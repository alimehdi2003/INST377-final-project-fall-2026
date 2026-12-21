# Developer Manual
Abbas Mehdi

## Installation
Explain how to download the repository and install dependencies.
Download the repo files. 

## Running the Application
Run locally through the public git repo. 

## Tests
Failed to reach deployment. 

## API Endpoints
Document all your GET and POST endpoints and explain what each one does.

GET /api/test-freehire

This endpoint retrieves technology job listings from the FreeHire API. It searches multiple technology categories, including software engineering, cybersecurity, data science, and artificial intelligence. The endpoint returns up to 10 job listings in JSON format for the frontend to display.

POST /api/saved-companies

This endpoint was intended to allow users to save company information to the Supabase database. However, due to time constraints, the endpoint was created but its database functionality was not completed.

GET /api/saved-companies

This endpoint was intended to retrieve previously saved company information from the Supabase database and display it on the frontend. Similar to the POST endpoint, the route was created but the database functionality remains incomplete.

## Known Bugs
Endpoints lack connections to database from backend. Confused fetch APIs as a frontend specification. Syntax errors are very prevelent due to the lack of grasp on backend fundamentals. 

## Future Development Roadmap
I believe this project would require more people with additional development time, as I was unable to complete the Supabase database integration and expand the application to allow users to compare their resumes against actual job descriptions. I would advise to more experinced developers to conduct further research into automated hiring systems, refining my lack of context visuals, and develop a more sophisticated analysis of the factors that may influence hiring decisions.

