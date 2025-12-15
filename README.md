- Install the dependencies  
`npm install`

- Run it on local windows laptop  
`npm run dev`  
above command gives a port number, run `https://localhost:5000` from the browser

- Create a dist folder that needs to be deployed  
   -- `npm run build`  
       files will be in `dist/public` folder that needs to be moved to namecheap `public_html` folder
  
   -- php/ 
      folder needs to be deployed along with it to public_html/php

[Formspree.io](https://formspree.io) setup is under `miraclesolutionsllc@gmail.com` account for contact form

Deployment can be done with ssh/scp from WSL 
scp -r -p <port_from_cpanel> ./php ./dist/public <username from cpanel>@<ip address>:public_html
