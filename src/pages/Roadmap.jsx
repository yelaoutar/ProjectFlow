import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    ReactFlowProvider,
    addEdge,
    useReactFlow,
    Handle,
    Position
} from 'reactflow';
import 'reactflow/dist/style.css';
import dagre from 'dagre';
import getRoadMap from '../api/GetRoadMap';
import getRoadMaps from '../api/getRoadMaps';
import getProfile from '../api/getProfile';
import getTasks from '../api/getTasks';
import saveRoadMaps from '../api/saveRoadMap';
import CustomSelect from '../components/ui/CustomSelect';

const nodeWidth = 172;
const nodeHeight = 80;

const getLayoutedElements = (nodes, edges, direction = 'TB') => {
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));

    dagreGraph.setGraph({ rankdir: direction });

    nodes.forEach((node) => {
        dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
    });

    edges.forEach((edge) => {
        dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);

    const layoutedNodes = nodes.map((node) => {
        const nodeWithPosition = dagreGraph.node(node.id);
        return {
            ...node,
            position: {
                x: nodeWithPosition.x - nodeWidth / 2,
                y: nodeWithPosition.y - nodeHeight / 2,
            },
        };
    });

    return { nodes: layoutedNodes, edges };
};

const CustomTaskNode = ({ data }) => {
    return (
        <div style={{
            border: '1px solid #777',
            borderRadius: '8px',
            padding: '10px',
            background: 'white',
            width: 170,
            fontSize: '12px',
            position: 'relative'
        }}>

            <Handle type="target" position={Position.Top} id="top" style={{ background: '#555' }} />


            <Handle type="target" position={Position.Left} id="left-target" style={{ top: '30%', background: '#555' }} />
            <Handle type="source" position={Position.Left} id="left-source" style={{ top: '70%', background: '#555' }} />

            <div>
                <div className="font-bold">{data.titre || data.title}</div>
                <div className="text-xs text-gray-500">{data.status}</div>
            </div>

            {/* Right Handle */}
            <Handle type="source" position={Position.Right} id="right-source" style={{ top: '30%', background: '#555' }} />
            <Handle type="target" position={Position.Right} id="right-target" style={{ top: '70%', background: '#555' }} />

            {/* Bottom Handle */}
            <Handle type="source" position={Position.Bottom} id="bottom" style={{ background: '#555' }} />
        </div>
    );
};


const nodeTypes = {
    customTaskNode: CustomTaskNode,
};

const RoadmapContent = () => {
    const projects = useSelector((state) => state.projects.projects);
    const [selectedProjectId, setSelectedProjectId] = useState('');
    const [loading, setLoading] = useState(false);
    const [mode, setMode] = useState('selection');


    const formatAiNodes = (rawNodes, rawEdges) => {
        const initialNodes = rawNodes.map(node => ({
            id: node.id.toString(),
            data: {
                label: (
                    <div>
                        <div className="font-bold mb-1">{node.title}</div>
                        {node.estimated_time && (
                            <div className="text-xs">
                                Est: {node.estimated_time.min}-{node.estimated_time.max} min
                            </div>
                        )}
                    </div>
                )
            },
            position: { x: 0, y: 0 },
            style: {
                border: '1px solid #777',
                borderRadius: '8px',
                padding: '10px',
                background: 'white',
                width: 170,
                fontSize: '12px',
                color: 'black',
                cursor: 'default'
            }
        }));

        const initialEdges = rawEdges.map((edge) => ({
            id: `e${edge.from}-${edge.to}`,
            source: edge.from.toString(),
            target: edge.to.toString(),
            type: 'smoothstep',
            animated: true
        }));

        return getLayoutedElements(initialNodes, initialEdges);
    };


    const [projectTasks, setProjectTasks] = useState([]);
    const [tasksLoading, setTasksLoading] = useState(false);
    const reactFlowWrapper = useRef(null);
    const { project } = useReactFlow();

    // React Flow state
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const [rawRoadmapData, setRawRoadmapData] = useState(null);

    const [historyRoadmaps, setHistoryRoadmaps] = useState([]);
    const [selectedHistoryRoadmapId, setSelectedHistoryRoadmapId] = useState('');



    useEffect(() => {
        if (mode === 'custom' && selectedProjectId) {
            const fetchTasks = async () => {
                setTasksLoading(true);
                try {
                    const token = localStorage.getItem('token');
                    const response = await getTasks(token, selectedProjectId);
                    const tasksData = Array.isArray(response.data) ? response.data : response.data.tasks || [];
                    setProjectTasks(tasksData);
                } catch (err) {
                    console.error("Failed to fetch tasks", err);
                } finally {
                    setTasksLoading(false);
                }
            };
            fetchTasks();
        }
    }, [mode, selectedProjectId]);

    const handleEnterHistoryMode = async () => {
        setMode('history');
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const profileRes = await getProfile(token);
            const userId = profileRes.data.id;

            const roadmapsRes = await getRoadMaps(token, userId);
            setHistoryRoadmaps(roadmapsRes.data);
        } catch (error) {
            console.error("Failed to load history", error);
            alert("Failed to load history. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleSelectHistoryRoadmap = (roadmapId) => {
        setSelectedHistoryRoadmapId(roadmapId);
        const selectedMap = historyRoadmaps.find(m => m.id.toString() === roadmapId.toString());
        if (selectedMap) {


            let loadedNodes = [];
            let loadedEdges = [];

            console.log("Debug History Map:", selectedMap);

            const extractData = (source) => {
                try {
                    if (source.nodes) {
                        loadedNodes = typeof source.nodes === 'string' ? JSON.parse(source.nodes) : source.nodes;
                    }
                    if (source.edges) {
                        loadedEdges = typeof source.edges === 'string' ? JSON.parse(source.edges) : source.edges;
                    }
                } catch (e) {
                    console.error("Error parsing roadmap data", e);
                }
            };

            extractData(selectedMap);

            if ((!loadedNodes || !loadedNodes.length) && selectedMap.data) {
                const dataObj = typeof selectedMap.data === 'string' ? JSON.parse(selectedMap.data) : selectedMap.data;
                extractData(dataObj);
            }

            if (!Array.isArray(loadedNodes)) loadedNodes = [];
            if (!Array.isArray(loadedEdges)) loadedEdges = [];



            const isRawAiData = loadedNodes.length > 0 && (!loadedNodes[0].position && loadedNodes[0].id && loadedNodes[0].title);

            if (isRawAiData) {
                console.log("Detected Raw AI Data, formatting...");
                const { nodes: layoutedNodes, edges: layoutedEdges } = formatAiNodes(loadedNodes, loadedEdges);
                setNodes(layoutedNodes);
                setEdges(layoutedEdges);
            } else {
                loadedNodes = loadedNodes.map((node, index) => ({
                    ...node,
                    id: node.id ? node.id.toString() : `node-${index}`,
                    position: node.position || { x: 0, y: 0 },
                    data: node.data || {}
                }));

                setNodes(loadedNodes);
                setEdges(loadedEdges);
            }
        }
    };


    const handleGenerateRoadmap = async () => {
        if (!selectedProjectId) return;

        setLoading(true);
        try {
            const data = await getRoadMap(selectedProjectId);
            setRawRoadmapData(data);

            const { nodes: layoutedNodes, edges: layoutedEdges } = formatAiNodes(data.nodes, data.edges);

            setNodes(layoutedNodes);
            setEdges(layoutedEdges);
            setMode('ai');


        } catch (error) {
            console.error("Failed to generate roadmap:", error);

        } finally {
            setLoading(false);
        }
    };

    const handleSaveRoadmap = async () => {
        // Validation: must have project selected and content to save
        if (!selectedProjectId) return;
        if (mode === 'ai' && !rawRoadmapData) return;
        if (mode === 'custom' && nodes.length === 0) return;

        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            let dataToSave;

            if (mode === 'ai') {
                dataToSave = rawRoadmapData;
            } else {
                // Custom mode: save current nodes and edges            
                dataToSave = {
                    nodes,
                    edges
                };
            }

            await saveRoadMaps(token, dataToSave, selectedProjectId);
            alert('Roadmap saved successfully!');
        } catch (error) {
            console.error("Failed to save roadmap:", error);
            alert('Failed to save roadmap.');
        } finally {
            setLoading(false);
        }
    };

    const handleBackToSelection = () => {
        setMode('selection');
        setSelectedProjectId('');
        setNodes([]);
        setEdges([]);
        setProjectTasks([]);
        setRawRoadmapData(null);
        setHistoryRoadmaps([]);
        setSelectedHistoryRoadmapId('');
    };

    // --- Custom Drag & Drop Logic ---
    const onDragStart = (event, nodeType, taskData) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.setData('application/taskData', JSON.stringify(taskData));
        event.dataTransfer.effectAllowed = 'move';
    };

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);



    const onDrop = useCallback(
        (event) => {
            event.preventDefault();

            const type = event.dataTransfer.getData('application/reactflow');
            const taskDataString = event.dataTransfer.getData('application/taskData');

            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
                return;
            }

            const taskData = taskDataString ? JSON.parse(taskDataString) : {};

            const position = reactFlowInstance.screenToFlowPosition({
                x: event.clientX,
                y: event.clientY,
            });

            const newNode = {
                id: `task_${taskData.id || Date.now()}`,
                type: 'customTaskNode', // Use the custom node type
                position,
                data: {
                    titre: taskData.titre,
                    title: taskData.title,
                    status: taskData.status
                },
            };

            setNodes((nds) => nds.concat(newNode));
        },
        [reactFlowInstance]
    );

    const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), []);


    return (
        <div className="flex flex-1 overflow-hidden h-full">
            <style>
                {`
                    .react-flow__handle {
                        opacity: 0 !important;
                        cursor: default !important;
                    }
                     /* Allow handles to be visible in custom mode to verify connections if needed, 
                        or keep them hidden but allow connections logic to work. 
                        Usually connecting requires visible handles. 
                        Let's override this for custom mode only maybe? 
                        For now, removing the total opacity 0 override or making it conditional would be best,
                        but to preserve AI look, we can keep it for now and maybe override inline for custom nodes if needed,
                        or just let user connect by dragging from invisible handles (hard).
                        Let's make handles visible for custom mode.
                     */
                    ${mode === 'custom' ? `
                        .react-flow__handle {
                            opacity: 1 !important; 
                            cursor: pointer !important;
                            width: 8px;
                            height: 8px;
                            background: #555;
                        }
                    ` : ''}
                    
                    .react-flow__attribution {
                        display: none !important;
                    }
                `}
            </style>

            {/* Sidebar (Left Panel) - Only for Custom Mode */}
            {mode === 'custom' && (
                <aside className="w-72 bg-white dark:bg-background-dark border-r border-gray-200 dark:border-gray-800 flex flex-col hidden lg:flex shrink-0">
                    <div className="p-6 flex flex-col h-full overflow-hidden">
                        <div className="flex items-center gap-2 mb-4">
                            <button onClick={handleBackToSelection} className="text-slate-500 hover:text-slate-700">
                                <span className="material-symbols-outlined">arrow_back</span>
                            </button>
                            <h2 className="font-bold text-slate-800 dark:text-white">Project Tasks</h2>
                        </div>

                        {!selectedProjectId ? (
                            <p className="text-sm text-slate-500">Select a project to see tasks.</p>
                        ) : tasksLoading ? (
                            <div className="flex justify-center p-4"><span className="animate-spin material-symbols-outlined text-primary">progress_activity</span></div>
                        ) : (
                            <div className="flex flex-col gap-2 overflow-y-auto flex-1 pr-1">
                                {projectTasks.length === 0 ? (
                                    <p className="text-sm text-slate-500">No tasks found.</p>
                                ) : (
                                    projectTasks.map(task => (
                                        <div
                                            key={task.id}
                                            className="p-3 bg-gray-50 border border-gray-200 rounded-lg cursor-grab hover:bg-gray-100 active:cursor-grabbing shadow-sm"
                                            draggable
                                            onDragStart={(event) => onDragStart(event, 'default', task)}
                                        >
                                            <p className="text-sm font-medium text-slate-700">{task.titre || task.title}</p>
                                            <div className="flex items-center justify-between mt-1">
                                                <span className={`text-[10px] px-1.5 py-0.5 rounded ${task.priority === 'High' ? 'bg-red-100 text-red-600' :
                                                    task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'
                                                    }`}>
                                                    {task.priority || 'Normal'}
                                                </span>
                                                <span className="text-[10px] text-slate-400">
                                                    {task.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                        <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-xs rounded-lg border border-blue-100">
                            Drag tasks to the canvas on the right to build your roadmap.
                        </div>
                    </div>
                </aside>
            )}

            <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark relative flex flex-col">
                <div className="max-w-5xl mx-auto px-6 py-8 md:px-10 md:py-12 flex flex-col gap-8 w-full h-full">

                    {mode === 'selection' && (
                        <div className="flex flex-col items-center justify-center h-full gap-8 animate-fade-in-up">
                            <div className="text-center space-y-2">
                                <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                    Create Your Roadmap
                                </h1>
                                <p className="text-lg text-slate-500 dark:text-slate-400">
                                    Choose how you want to build your project plan
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">

                                <button
                                    onClick={() => setMode('ai')}
                                    className="group relative flex flex-col items-center p-8 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 text-left"
                                >
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                                        <span className="material-symbols-outlined text-3xl text-white">auto_awesome</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">AI Generated</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 text-center leading-relaxed">
                                        Let our AI analyze your project data and automatically create a detailed, optimized roadmap for you in seconds.
                                    </p>
                                </button>




                                <button
                                    onClick={handleEnterHistoryMode}
                                    className="group relative flex flex-col items-center p-8 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 hover:border-orange-500/50 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 text-left"
                                >
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center mb-6 shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform duration-300">
                                        <span className="material-symbols-outlined text-3xl text-white">history</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">History</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 text-center leading-relaxed">
                                        View and manage your previously generated and saved roadmaps.
                                    </p>
                                </button>

                                {/* Custom Option */}
                                <button
                                    onClick={() => setMode('custom')}
                                    className="group relative flex flex-col items-center p-8 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300 text-left"
                                >
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform duration-300">
                                        <span className="material-symbols-outlined text-3xl text-white">edit_note</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Custom Roadmap</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 text-center leading-relaxed">
                                        Build your roadmap manually by dragging and dropping tasks. Full control over structure and layout.
                                    </p>
                                </button>
                            </div>

                        </div>
                    )}

                    {/* AI MODE */}
                    {mode === 'ai' && (
                        <>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={handleBackToSelection}
                                    className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-slate-500 hover:text-slate-900 hover:bg-gray-50 transition-colors"
                                >
                                    <span className="material-symbols-outlined">arrow_back</span>
                                </button>
                                <section>
                                    <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl md:text-4xl font-extrabold leading-tight mb-2">AI Generated Roadmap</h1>
                                    <p className="text-slate-500 dark:text-slate-400 text-lg">Your automatically generated project plan.</p>
                                </section>
                            </div>


                            <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 md:p-8 shrink-0">
                                <div className="flex flex-col gap-6">
                                    <div className="flex flex-col gap-3">
                                        <label className="text-slate-900 dark:text-white text-sm font-bold flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary text-lg">folder_open</span>
                                            Select Existing Project
                                        </label>
                                        <div className="w-full">
                                            <CustomSelect
                                                options={projects.map(p => ({
                                                    label: p.name,
                                                    value: p.id,
                                                    subLabel: p.due_date ? `Due ${new Date(p.due_date).toLocaleDateString()}` : ''
                                                }))}
                                                value={selectedProjectId}
                                                onChange={(val) => setSelectedProjectId(val)}
                                                placeholder="-- Choose a project --"
                                            />
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 ml-1">The generated roadmap will be based on the project's current details and deadline.</p>
                                    </div>
                                    <div className="h-px bg-gray-100 dark:bg-gray-800 w-full my-2"></div>
                                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                            <span className="material-symbols-outlined text-lg">info</span>
                                            <span>AI will analyze task list, milestones, and deadlines.</span>
                                        </div>
                                        <button
                                            onClick={handleGenerateRoadmap}
                                            disabled={loading || !selectedProjectId}
                                            className={`w-full md:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-blue-500/30 transition-all hover:scale-[1.02] active:scale-[0.98] ${loading ? 'opacity-70 cursor-wait' : ''}`}
                                        >
                                            <span className={`material-symbols-outlined ${loading ? 'animate-spin' : 'animate-pulse'}`}>
                                                {loading ? 'refresh' : 'auto_awesome'}
                                            </span>
                                            {loading ? 'Generating...' : 'Generate Roadmap'}
                                        </button>

                                        {/* Save Button for AI Mode */}
                                        {nodes.length > 0 && (
                                            <button
                                                onClick={handleSaveRoadmap}
                                                disabled={loading}
                                                className={`w-full md:w-auto flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-green-500/30 transition-all hover:scale-[1.02] active:scale-[0.98] ${loading ? 'opacity-70 cursor-wait' : ''}`}
                                            >
                                                <span className="material-symbols-outlined">save</span>
                                                Save Roadmap
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </section>


                            {nodes.length > 0 && (
                                <section className="flex-1 min-h-[500px] bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden animate-fade-in-up">
                                    <ReactFlow
                                        nodes={nodes}
                                        edges={edges}
                                        onNodesChange={onNodesChange}
                                        onEdgesChange={onEdgesChange}
                                        nodesDraggable={true}
                                        nodesConnectable={false}
                                        edgesUpdatable={false}
                                        fitView
                                    >
                                        <Controls />
                                        <MiniMap />
                                        <Background gap={12} size={1} />
                                    </ReactFlow>
                                </section>
                            )}
                        </>
                    )}

                    {/* CUSTOM MODE */}
                    {mode === 'custom' && (
                        <>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={handleBackToSelection}
                                    className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-slate-500 hover:text-slate-900 hover:bg-gray-50 transition-colors"
                                >
                                    <span className="material-symbols-outlined">arrow_back</span>
                                </button>
                                <div className="flex-1">
                                    <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl font-extrabold leading-tight">Custom Roadmap Builder</h1>
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-slate-500 dark:text-slate-400 text-sm">Select project and drag tasks to build.</p>
                                    </div>
                                </div>
                                <div className="w-72">
                                    <CustomSelect
                                        options={projects.map(p => ({
                                            label: p.name,
                                            value: p.id
                                        }))}
                                        value={selectedProjectId}
                                        onChange={(val) => setSelectedProjectId(val)}
                                        placeholder="-- Select Project --"
                                    />
                                </div>
                                {/** Save Button for Custom Mode */}
                                {nodes.length > 0 && selectedProjectId && (
                                    <button
                                        onClick={handleSaveRoadmap}
                                        disabled={loading}
                                        className={`flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] ${loading ? 'opacity-70 cursor-wait' : ''}`}
                                    >
                                        <span className="material-symbols-outlined text-sm">save</span>
                                        Save
                                    </button>
                                )}
                            </div>

                            <section
                                className="flex-1 min-h-[500px] bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden animate-fade-in-up relative"
                                ref={reactFlowWrapper}
                            >
                                <ReactFlow
                                    nodes={nodes}
                                    edges={edges}
                                    onNodesChange={onNodesChange}
                                    onEdgesChange={onEdgesChange}
                                    onConnect={onConnect}
                                    onInit={setReactFlowInstance}
                                    onDrop={onDrop}
                                    onDragOver={onDragOver}
                                    nodeTypes={nodeTypes} // Pass custom node types
                                    fitView
                                >
                                    <Controls />
                                    <MiniMap />
                                    <Background gap={12} size={1} />
                                </ReactFlow>

                                {nodes.length === 0 && (
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <p className="text-slate-400 font-medium">Drag tasks here to start</p>
                                    </div>
                                )}
                            </section>
                        </>
                    )}

                    {/* HISTORY MODE */}
                    {mode === 'history' && (
                        <>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={handleBackToSelection}
                                    className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-slate-500 hover:text-slate-900 hover:bg-gray-50 transition-colors"
                                >
                                    <span className="material-symbols-outlined">arrow_back</span>
                                </button>
                                <div className="flex-1">
                                    <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl font-extrabold leading-tight">Roadmap History</h1>
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-slate-500 dark:text-slate-400 text-sm">View your previously saved roadmaps.</p>
                                    </div>
                                </div>
                                <div className="w-80">
                                    <CustomSelect
                                        options={historyRoadmaps.map(map => {
                                            const project = projects.find(p => p.id === map.project_id);
                                            const projectName = project ? project.name : 'Unknown Project';
                                            return {
                                                label: `${projectName} V${map.id}`,
                                                value: map.id
                                            };
                                        })}
                                        value={selectedHistoryRoadmapId}
                                        onChange={(val) => handleSelectHistoryRoadmap(val)}
                                        placeholder="-- Select a Roadmap --"
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            {selectedHistoryRoadmapId && nodes.length > 0 && (
                                <section className="flex-1 min-h-[500px] bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden animate-fade-in-up">
                                    <ReactFlow
                                        nodes={nodes}
                                        edges={edges}
                                        onNodesChange={onNodesChange}
                                        onEdgesChange={onEdgesChange}
                                        nodesDraggable={false}
                                        nodesConnectable={false}
                                        edgesUpdatable={false}
                                        elementsSelectable={false}
                                        nodesFocusable={false}
                                        edgesFocusable={false}
                                        panOnDrag={true}
                                        zoomOnScroll={true}
                                        nodeTypes={nodeTypes}
                                        fitView
                                    >
                                        <Controls />
                                        <MiniMap />
                                        <Background gap={12} size={1} />
                                    </ReactFlow>
                                </section>
                            )}
                            {(!selectedHistoryRoadmapId || nodes.length === 0) && (
                                <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                                    <span className="material-symbols-outlined text-6xl mb-4 text-slate-200">history_edu</span>
                                    <p>Select a roadmap from the history list to view it.</p>
                                </div>
                            )}
                        </>
                    )}

                    <div className="h-12"></div>
                </div>
            </main>
        </div>
    );
};

// Wrap with provider for internal hooks usage
const Roadmap = () => {
    return (
        <ReactFlowProvider>
            <RoadmapContent />
        </ReactFlowProvider>
    );
}

export default Roadmap;
