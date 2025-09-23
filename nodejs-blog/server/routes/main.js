const express = require('express');
const router = express.Router();
const post = require('../models/post');

// get / Home
router.get('/', async (req, res) => {

    const locals = {
        title: "Blogit",
        description: "Simple blog created with NodeJs, Express & MongoDb"
    }

    try{
        const data = await post.find();
        res.render('index', {locals, data, currentRoute: '/'});
    } catch (error) {
        console.log(error);
    }

    
})

// get / post: id

router.get('/post/:id', async (req, res) => {

    try{
        let slug = req.params.id;

        const data = await post.findById({ _id: slug });

        const locals = {
            title: data.title,
            description: "Simple blog created with NodeJs, Express & MongoDb",
            currentRoute: `/post/${slug}`
        }

        res.render('post', {locals, data, currentRoute: '/'});
    } catch (error) {
        console.log(error);
    }

    
})

// post / searchTerm

router.post('/search', async (req, res) => {

    
    try{
        const locals = {
            title: "Blogit",
            description: "Simple blog created with NodeJs, Express & MongoDb"
        }

        let searchTerm = req.body.searchTerm;
        const searchNoSpecialChar = searchTerm.replace(/[^a-zA-X0-9]/g, "")
        const data = await post.find({
            $or: [
                { title: { $regex: new RegExp(searchNoSpecialChar, 'i')}},
                { body: { $regex: new RegExp(searchNoSpecialChar, 'i')}},
            ]
        });
        res.render("search1", {
            data,
            locals
        });
    } catch (error) {
        console.log(error);
    }

    
})


router.get('/about', (req, res) => {
    res.render('about',
        { currentRoute: '/about'} 
    )
})

router.get('/contact', (req, res) => {
    res.render('contact', { currentRoute: '/contact'} )
})

// function insertPostData() {
//     post.insertMany([
//     {
//         title: "This is a motherfucking blog",
//         body: "This is the motherfucking body"
//     },
//     {
//         title: "This is a motherfucking blog",
//         body: "This is the motherfucking body"
//     },
//     {
//         title: "This is a motherfucking blog",
//         body: "This is the motherfucking body"
//     },
//     {
//         title: "This is a motherfucking blog",
//         body: "This is the motherfucking body"
//     },
//     {
//         title: "This is a motherfucking blog",
//         body: "This is the motherfucking body"
//     },
// ])
// }
// insertPostData();

module.exports = router;