# cse2102-fall25-Team21

Trello link - https://trello.com/b/0JJemKAc/cse-2102-project-board


Figma link - https://www.figma.com/proto/vacg7lTCRlB7nE0GfuNgzw/Milestone-3?node-id=4-6&p=f&t=7wf4FApUn9rPG8Pa-1&scaling=scale-down&content-scaling=fixed&page-id=4%3A2&starting-point-node-id=4%3A6


**Docker Backend Instructions:**

1. CD into the backend folder
2. Run the following command
> docker build -t backend .
3. Run the following command after building the image 
> docker run -p 5000:5000 backend
4. After running the container, open the localhost url in your browser and go to the following endpoints 
>/items, /users, /apidocs
5. To test API connection from the backend, run either of the following commands in the terminal
>pytest .\backend\
 
> python -m pytest -v


**Swagger API Instructions (After step 4 - /apidocs endpoint):**

1. Under "Items" click on "get_items" on the right side 
2. Then click "Try it out" and "Execute" after that
3. Verify that the output matches the database in **marketplace.db**
4. Then click on "post_items" on the right side 
5. Then click "Try it out"
6. Change the description, name, owner_id, and price parameters as needed 
7. Click "Execute" and verify the **201 code**
8. Then click "get_items__item_id_" on the right side 
9. Then click "Try it out"
10. Type any integer in the field and press "Execute"
11. If the item exists, verify the **200 code** otherwise check for the **404 code**
12. Then click "get_users" on the right side 
13. Repeat step 2 
14. Verify that the output matches the example
15. Then click "get_users__user_id_" on the right side 
16. Then click "Try it out"
17. Enter the UConn netID of one of the group members to verify success and a fake netID to verify error
18. Check **200 code** for success and **404 code** for error


**Docker Frontend Instructions:**

1. CD into the frontend folder
2. Run the following command:
> docker build -t frontend .

Note: you may name the image whatever you would like, we chose "frontend."

3. Once the image has been built, run the following command:
> docker run -d -p 5173:5173 frontend
4. Once the container is running, open localhost:5173 in your browser.
5. You can now freely navigate throughout the frontend.


**Interaction between the frontend and backend**

1. Run both the frontend and backend containers using the steps mentioned above.
2. Open localhost:5173 in your browser and do one of the following: 1. Press "Click here to post an item" or 2. Go to localhost:5173/postitem.
4. Enter an item name, description, and price.  Click "Post Item" when done.
5. Open localhost:5000/items in your browser and verify that the item you added is displayed.


Colors for coding: 
Light pink - #ddb8b4;
Light pink button hover - #c4a29f;
Header / Footer pink – #BE9A98;
Dark grey – rgb(54, 54, 54);
Light grey – #b5b5b5;
Button green - rgba(13, 119, 30, 0.514);
Green button hover - rgba(3, 114, 3, 0.63);
