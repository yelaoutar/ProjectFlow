
export const getInvitationEmail = ({ projectName, senderName, acceptLink }) => {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Invitation to ${projectName}</title>
    <style>
        /* Reset and Base Styles */
        body { margin: 0; padding: 0; background-color: #f6f9fc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; -webkit-font-smoothing: antialiased; }
        table { border-collapse: collapse; width: 100%; }
        
        /* Container */
        .wrapper { width: 100%; table-layout: fixed; background-color: #f6f9fc; padding-bottom: 40px; }
        .main-content { background-color: #ffffff; margin: 0 auto; max-width: 600px; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
        
        /* Header */
        .header { padding: 40px 0 24px 0; text-align: center; border-bottom: 1px solid #f0f0f0; }
        
        /* Body */
        .body-content { padding: 40px 48px; text-align: left; color: #32325d; }
        .heading { font-size: 24px; font-weight: 600; margin: 0 0 24px 0; color: #1a1f36; }
        .text { font-size: 16px; line-height: 26px; margin: 0 0 24px 0; color: #525f7f; }
        .emphasis { font-weight: 600; color: #1a1f36; }
        
        /* Project Card */
        .project-card { background-color: #f7fafc; border: 1px solid #e3e8ee; border-radius: 6px; padding: 20px; margin-bottom: 32px; }
        .card-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #edf2f7; }
        .card-row:last-child { border-bottom: none; }
        .card-label { font-size: 14px; color: #8898aa; font-weight: 500; }
        .card-value { font-size: 14px; color: #32325d; font-weight: 600; }
        
        /* Button */
        .btn-container { text-align: center; margin: 32px 0; }
        .btn { display: inline-block; background-color: #2b7cee; color: #ffffff !important; font-size: 16px; font-weight: 600; text-decoration: none; padding: 14px 32px; border-radius: 6px; transition: background-color 0.2s; box-shadow: 0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08); }
        .btn:hover { background-color: #1a65d6; }
        
        /* Footer */
        .footer { padding-top: 24px; text-align: center; font-size: 12px; color: #8898aa; }
        .footer a { color: #8898aa; text-decoration: none; margin: 0 8px; }
        .footer a:hover { color: #32325d; }
        
        /* Mobile */
        @media only screen and (max-width: 600px) {
            .body-content { padding: 32px 24px; }
            .main-content { border-radius: 0; }
        }
    </style>
</head>
<body>
    <div class="wrapper">
        <table role="presentation">
            <tr>
                <td align="center" style="padding-top: 40px; padding-bottom: 20px;">
                    <!-- Logo Section - Using explicit pixel dimensions and block display -->
                    <div style="margin-bottom: 10px;">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style="display: block; margin: 0 auto;">
                            <path clip-rule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="#2b7cee" fill-rule="evenodd"/>
                        </svg>
                    </div>
                    <div style="font-family: 'Inter', sans-serif; font-size: 20px; font-weight: 700; color: #1a1f36; letter-spacing: -0.5px;">ProjectFlow</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <div class="main-content">
                        <div class="body-content">
                            <h1 class="heading">You've been invited to collaborate</h1>
                            <p class="text">
                                <span class="emphasis">${senderName}</span> has invited you to join the project <span class="emphasis">${projectName}</span> on ProjectFlow.
                            </p>
                            
                            <div class="project-card">
                                <div class="card-row">
                                    <span class="card-label">Project Name</span>
                                    <span class="card-value">${projectName}</span>
                                </div>
                                <div class="card-row">
                                    <span class="card-label">Invited By</span>
                                    <span class="card-value">${senderName}</span>
                                </div>
                                <div class="card-row">
                                    <span class="card-label">Role</span>
                                    <span class="card-value">Collaborator</span>
                                </div>
                            </div>

                            <div class="btn-container">
                                <a href="${acceptLink}" class="btn" style="color: #ffffff !important;">Accept Invitation</a>
                            </div>
                            
                            <p class="text" style="font-size: 14px; color: #8898aa; margin-bottom: 0;">
                                If you were not expecting this invitation, you can ignore this email.
                            </p>
                        </div>
                    </div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <div class="footer">
                        <p>&copy; 2025 ProjectFlow. All rights reserved.</p>
                        <p>
                            <a href="#">Privacy</a> &bull; <a href="#">Terms</a> &bull; <a href="#">Support</a>
                        </p>
                    </div>
                </td>
            </tr>
        </table>
    </div>
</body>
</html>
    `;
};

export const getInvitationAcceptedEmail = ({ projectName, joinDate, dashboardLink }) => {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to ${projectName}</title>
    <style>
        /* Reset and Base Styles */
        body { margin: 0; padding: 0; background-color: #f6f9fc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; -webkit-font-smoothing: antialiased; }
        table { border-collapse: collapse; width: 100%; }
        
        /* Container */
        .wrapper { width: 100%; table-layout: fixed; background-color: #f6f9fc; padding-bottom: 40px; }
        .main-content { background-color: #ffffff; margin: 0 auto; max-width: 600px; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
        
        /* Body */
        .body-content { padding: 40px 48px; text-align: left; color: #32325d; }
        .heading { font-size: 24px; font-weight: 600; margin: 0 0 24px 0; color: #1a1f36; }
        .text { font-size: 16px; line-height: 26px; margin: 0 0 24px 0; color: #525f7f; }
        .emphasis { font-weight: 600; color: #1a1f36; }
        
        /* Project Card */
        .project-card { background-color: #f7fafc; border: 1px solid #e3e8ee; border-radius: 6px; padding: 20px; margin-bottom: 32px; }
        .card-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #edf2f7; }
        .card-row:last-child { border-bottom: none; }
        .card-label { font-size: 14px; color: #8898aa; font-weight: 500; }
        .card-value { font-size: 14px; color: #32325d; font-weight: 600; }
        
        /* Button */
        .btn-container { text-align: center; margin: 32px 0; }
        .btn { display: inline-block; background-color: #2b7cee; color: #ffffff !important; font-size: 16px; font-weight: 600; text-decoration: none; padding: 14px 32px; border-radius: 6px; transition: background-color 0.2s; box-shadow: 0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08); }
        .btn:hover { background-color: #1a65d6; }
        
        /* Footer */
        .footer { padding-top: 24px; text-align: center; font-size: 12px; color: #8898aa; }
        .footer a { color: #8898aa; text-decoration: none; margin: 0 8px; }
        .footer a:hover { color: #32325d; }
        
        /* Mobile */
        @media only screen and (max-width: 600px) {
            .body-content { padding: 32px 24px; }
            .main-content { border-radius: 0; }
        }
    </style>
</head>
<body>
    <div class="wrapper">
        <table role="presentation">
            <tr>
                <td align="center" style="padding-top: 40px; padding-bottom: 20px;">
                    <!-- Logo Section -->
                    <div style="margin-bottom: 10px;">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style="display: block; margin: 0 auto;">
                            <path clip-rule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="#2b7cee" fill-rule="evenodd"/>
                        </svg>
                    </div>
                    <div style="font-family: 'Inter', sans-serif; font-size: 20px; font-weight: 700; color: #1a1f36; letter-spacing: -0.5px;">ProjectFlow</div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <div class="main-content">
                        <div class="body-content">
                            <h1 class="heading">Welcome to the team!</h1>
                            <p class="text">
                                You have successfully joined <span class="emphasis">${projectName}</span>. We're excited to have you on board.
                            </p>
                            
                            <div class="project-card">
                                <div class="card-row">
                                    <span class="card-label">Project Name</span>
                                    <span class="card-value">${projectName}</span>
                                </div>
                                <div class="card-row">
                                    <span class="card-label">Role</span>
                                    <span class="card-value">Collaborator</span>
                                </div>
                                <div class="card-row">
                                    <span class="card-label">Joined On</span>
                                    <span class="card-value">${joinDate}</span>
                                </div>
                            </div>

                            <div class="btn-container">
                                <a href="${dashboardLink}" class="btn" style="color: #ffffff !important;">Go to Dashboard</a>
                            </div>
                            
                            <p class="text" style="font-size: 14px; color: #8898aa; margin-bottom: 0;">
                                Ready to get started? Click the button above to view your project dashboard.
                            </p>
                        </div>
                    </div>
                </td>
            </tr>
            <tr>
                <td align="center">
                    <div class="footer">
                        <p>&copy; 2025 ProjectFlow. All rights reserved.</p>
                        <p>
                            <a href="#">Privacy</a> &bull; <a href="#">Terms</a> &bull; <a href="#">Support</a>
                        </p>
                    </div>
                </td>
            </tr>
        </table>
    </div>
</body>
</html>
    `;
};
