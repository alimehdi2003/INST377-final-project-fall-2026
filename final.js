const express = require('express');
const supabaseClient = require('@supabase/supabase-js');
const bodyParser = require('body-parser');
const app = express();


// Initialize Supabase Client
const supabaseUrl = 'https://eoiqxnpuaodpzwgucmwr.supabase.co';
const supabaseKey = 'sb_publishable_yAgBwEda9bdC6mEWfdEMxA_IrAMrEZ2';
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);



const port = 3000;

app.use(bodyParser.json());

app.use(express.static(__dirname + '/public'));

app.get('/', (req, res) => {
    res.sendFile('public/final.html', { root: __dirname });
});

app.get('/about', (req, res) => {
    res.sendFile('public/about.html', { root: __dirname });
});

app.get('/function', (req, res) => {
    res.sendFile('public/function.html', { root: __dirname });
});



app.get('/api/test-freehire', async (req, res) => {
    const response = await fetch(
        'https://freehire.me/api/v1/jobs/search?category=software_engineering,backend,frontend,fullstack,mobile,devops,data_engineering,data_science,ml_ai,ai_engineering,security&limit=10'
    );

    const data = await response.json();

    res.json(data);
});

app.post('/api/saved-companies', async (req, res) => {
   
});

app.get('/api/saved-companies', async (req, res) => {

});




app.listen(port, () => {
    console.log(`Express App listening on port: ${port}`);
});















 


