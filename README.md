
![image](https://github.com/user-attachments/assets/5fc528dc-8aac-4138-945c-e3b0689a126d)

# ACME11-MDI-FullStackApp | **Milestone Decisions Inc. Inventory-Maintenance Tracking Application**

## **Project Overview**
This project aims to develop an inventory-maintenance tracking application for Milestone Decisions Inc., a nonprofit organization that serves individuals with developmental and intellectual disabilities. The app will help organize and manage adaptive equipment across various Residential Habitations (Res-Habs) and other facilities, ensuring that equipment is properly maintained and easily accessible for residents who rely on it. The system will be built using MongoDB for data storage, allowing seamless real-time updates and access across all locations.

## **Project Goals and Objectives**
- **Inventory Management:** Create a comprehensive system to catalog all adaptive equipment, allowing staff to track each item by location and the resident using it.
- **Maintenance Tracking:** Implement a feature to schedule routine maintenance checks and send reminders to ensure equipment is always in optimal condition.
- **Interconnected Access:** Design an application that can be accessed across multiple facilities, providing seamless, real-time updates for staff members and supervisors.
- **User-Friendly Interface:** Build a simple, intuitive user interface for staff with varying levels of technical proficiency.
- **Notifications and Alerts:** Develop a notification system that sends alerts when maintenance is due or equipment requires attention.

## **Features**
- **Equipment Inventory:** Track and manage adaptive equipment by resident, location, and maintenance history.
- **Maintenance Scheduling:** Set up routine check-up schedules and send notifications for upcoming maintenance tasks.
- **Multi-Location Access:** Allow multiple locations (6 Res-Habs, main office, storage unit, and shared-housing facility) to access the inventory in real-time.
- **User Roles:** Differentiate access levels between caregivers, maintenance supervisors, and managers to ensure that only authorized personnel can make changes to the system.
- **Notes and Flagging:** Allow employees to add comments, flag equipment as "Broken," or mark it for future maintenance.

## **Technology Stack**
- **Front-End:** React (or React Native for mobile interface)
- **Back-End:** Node.js with Express.js
- **Database:** MongoDB
- **Deployment:** Hosted on a cloud platform (e.g., AWS, Heroku) with potential options for a free or paid URL
- **Notifications:** Integration with a notification service (e.g., Twilio, Firebase) to send reminders and alerts
- **Version Control:** Git and GitHub for source code management

## **Agile Workflow**
### **Sprints and Iterations**
The project will be developed in a series of 2-week sprints, with each sprint focusing on different aspects of the system. A review meeting will be held at the end of each sprint to assess progress and adapt to any changes or requirements.

### **User Stories and Backlog**
All user stories will be managed in the product backlog and will be prioritized based on feedback from our point of contact, Thea Fuhs, at Milestone Decisions Inc. Each story will be broken down into tasks for individual team members to work on during each sprint.

Example User Stories:
1. **View Equipment Details by Resident** - As a caregiver, I want to view all equipment assigned to a resident so that I can ensure it is available and in good condition.
2. **Maintenance Notification System** - As a maintenance supervisor, I want to receive notifications when equipment is due for maintenance so that I can ensure it remains functional.

### **Sprint Planning**
Sprint planning meetings will occur at the start of each sprint, where user stories will be assigned to team members, and acceptance criteria will be defined.

### **Daily Standups**
Daily standups will be conducted to track progress, identify blockers, and ensure everyone is aligned. Each member will share:
- **What they worked on yesterday**
- **What they plan to work on today**
- **Any blockers or challenges they're facing**

### **Sprint Reviews and Retrospectives**
At the end of each sprint, the team will conduct a sprint review to demonstrate completed work to the client and stakeholders. This will be followed by a retrospective to discuss what went well, what didn’t, and how the team can improve in the next sprint.

## **Project Milestones**
   **Video Guide**: 
    <a href="https://www.youtube.com/watch?v=J20Uh5-bNbM">
  <img src="https://github.com/user-attachments/assets/b97be689-4e59-4f0d-b7a3-d3683e705d11" alt="Sprint 1 Video Overview" width="400"/>
    </a>




1. **Sprint 1: Initial Setup and Database Design (10/5)**
   ## **Project Overview**
   The Inventory Tracking System is designed to help managers, caregivers, and maintenance supervisors efficiently manage and track adaptive equipment across facilities. This system aims to streamline the process of updating equipment status, managing equipment locations, and ensuring regular maintenance checks. The project’s goal is to provide a user-friendly interface and robust backend that addresses the needs of these user roles, ensuring transparency and efficiency in inventory management.

   ## **Team Members**
   1. Andrew Edson -    Role: Team Lead & Developer
   2. David Hofsetz -   Role:  Developer
   3. Ehiane Oigiagbe - Role:  Developer

   ## **Sprint 1 Objectives**
   The main objectives for Sprint 1 were:
   - To establish the core functionality of user roles and permissions.
   - Design the database structure to manage equipment details and user access.
   - Develop and set up the backend API to manage equipment, users, and inventory.
   - Create a user-friendly React frontend to facilitate user interactions with the system.
   - Implement user registration and login functionality.

   ## **Requirements Gathering**
   During our meetings with Thea Fuhs, we gathered key functional requirements for the project:
   1. **User Roles:** Managers, Maintenance Supervisors, and Caregivers.
      - Managers: Can add new equipment, modify equipment, assign roles, and have admin access.
      - Maintenance Supervisors: Can update equipment status, notify caregivers and managers.
      - Caregivers: Can view equipment details.
   2. **Equipment Management:** Maintenance flag and notifications for each piece of equipment.
   3. **Flexibility in Web Hosting:** Options for free or paid URL hosting.

   ## **User Stories**
   1. **As a Manager, I want to add new equipment so that I can keep track of all inventory.**
   2. **As a Maintenance Supervisor, I want to flag equipment for maintenance so that managers and caregivers are aware of its status.**
   3. **As a Caregiver, I want to view equipment details so that I can better assist residents.**
   4. **As a Manager, I want to assign roles to users so that each user has appropriate permissions in the system.**

   ## **Use Case and UML Diagrams**
   - Use Cases:
       > Use cases can be found in pages 3 - 7 in the [Requirements and specification Document](https://github.com/Andrew-Edson/ACME11-MDI-FullStackApp/blob/main/documentation/ACME%2011%20-%20Requirements%20and%20Specification.pdf)


   - UML Diagram:
        * ![Uml diagram](https://github.com/user-attachments/assets/4f6a6c8a-7226-4e7a-ac24-552f53f0e449)


   - Class Diagram:
        * ![Class Diagram](https://github.com/user-attachments/assets/d8499ce6-3bfb-4fc5-a3b9-1ff8522b729b)


   ## **System Setup and Current Status**
   At present, the client manages equipment tracking manually with spreadsheets. Our solution will automate this process, making it easier to maintain real-time updates and track maintenance schedules. The initial setup for the backend server, including API routes, MongoDB integration, and user authentication, has been completed. We are now working on connecting this backend with the React frontend.

   ## **Kanban Overview**
   We have used a Kanban board to manage our tasks for Sprint 1. Key issues include:
   - API routes for equipment and user management.
   - React component development for login and user registration.
   - Database schema creation and testing.

   Each team member contributed to the tasks, and the Kanban board reflects our progress, with each task tracked and assigned accordingly.

   ## **Skills Learned**
   During Sprint 1, the team developed new skills in:
   - MongoDB integration and managing complex user roles.
   - React frontend development, specifically in modularizing components and handling forms.
   - Effective use of Kanban boards for task management and progress tracking.

   ## **Sprint 1 Achievements**
   - User roles and permissions have been successfully implemented.
   - The core database schema for tracking equipment and users has been set up.
   - Backend API endpoints for managing users and equipment are functional.
   - A basic frontend with a user registration form has been developed.

   ### **Challenges Faced**
   - Initial difficulty in managing user roles in MongoDB.
   - Challenges in creating responsive frontend components for different user actions.
   - Issues with polyfills in Webpack during frontend setup.

   ## **Next Steps & Retrospective**
   ### **Next Steps:**
   1. Continue developing the frontend, including dashboards for managers and maintenance supervisors.
   2. Improve backend functionality for real-time equipment status updates.
   3. Start working on notifications for equipment that require maintenance.
   4. Add error handling and validation for all API routes.

   ### **Retrospective:**
   - **What went well:** 
       * Requirements Gathering
      * User Story Development
      * UML Diagrams 
       * We were able to set up the backend to a degree and modularize the frontend into manageable components.

   - **Areas of improvement:** 
      * Communication between frontend and backend teams needs to be more streamlined. We also need to allocate more time for testing.
      * Team Communication
      * Time Management

   - **Here are changes we plan to implement in the next sprint:**
      * Scheduled Bi-weekly meetings with Thea
      * Daily Stand-up meetings in Discord

   ## **Conclusion**
   Sprint 1 successfully laid the foundation for the Inventory Tracking System. With a strong backend in place and a functioning user interface, we are well-positioned to build upon this progress in Sprint 2.

   Thank you to Thea Fuhs and the rest of the stakeholders for their valuable input during this sprint.






## **Testing Strategy**
The application will undergo both unit and integration testing. We will use:
- **Mocha/Chai** for unit testing
- **Selenium** for end-to-end testing
- Manual testing will be performed at the end of each sprint to ensure all functionalities meet the acceptance criteria

## **Deployment**
The application will be deployed on a cloud platform with considerations for both a free and a paid URL option, depending on Milestone Decisions' preferences.

## **Documentation**
We will maintain documentation throughout the development process, which will include:
- User manuals
- Technical documentation

## **Team Members**
- **Andrew Edson** – Project Lead / Developer
- **David Hofsetz** – Developer
- **Ehiane Oigiagbe** – Developer


## **Client Information**
**Client:** Milestone Decisions Inc.  
**Contact Person:** Thea Fuhs  
**Email:** thea@milestonedecisions.com  
**Preferred Meeting Method:** Online or in-person  
**Preferred Meeting Frequency:** Bi-weekly
