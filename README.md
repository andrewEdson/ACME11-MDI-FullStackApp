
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
1. **Sprint 1: Initial Setup and Database Design**
   - Define database schema using MongoDB
   - Set up the basic structure of the React front-end and Node.js back-end

2. **Sprint 2: Equipment Inventory Module**
   - Implement features for adding, updating, and deleting equipment records
   - Create a search functionality to locate equipment by resident or location

3. **Sprint 3: Maintenance Scheduling and Notification**
   - Develop the maintenance scheduling system
   - Integrate notifications for upcoming maintenance

4. **Sprint 4: Multi-Location Access and User Roles**
   - Implement features to connect multiple locations
   - Define access levels for different user roles

5. **Sprint 5: Testing and Quality Assurance**
   - Conduct comprehensive testing of all modules
   - Address bugs and refine the application based on feedback

6. **Sprint 6: Deployment and User Training**
   - Deploy the application to the chosen cloud platform
   - Create training materials and conduct training sessions for Milestone Decisions staff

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
