const express = require('express'); // Import the Express framework
const router=express.Router();//create a new router object to handle router seperately from main app
const items = require('../fakeDb'); //fake database of items

router.get(`/`, (req, res) => res.json(items));  //get router to return all items in the "database"


//post router to add item..this means when a user sends
// a post request to /items, we will add an item to our "database"
router.post('/',(req,res)=>{
    const {name,price}=req.body;  //destructure name and price from the request body
    const newItem ={name,price}; //create a new item object
    items.push(newItem); //add the new item to the items array
    res.status(201).json({added:newItem});  //send a response with status 201 (Created) and the new item
})

router.get(`/:name`,(req,res)=>{  //route to get a specific item by name
    const itemName = req.params.name;  //params are used to capture values in the URL
    const item = items.find(item=>item.name===itemName);// find the item in the array that matches the name
    if(!item){ //if not found return 404
        return res.status(404).json({error:`Item not found`});
    }
    return res.json({item}); //if found respond with the item

})


router.patch(`/:name`,(req,res)=>{
const itemName=req.params.name; //get the item name from the URL parameters
const item = items.find(item=>item.name===itemName); 

if(!item){
    return res.status(404).json({error:`Item not found`});
}
item.name=req.body.name || item.name;  //update the name if provided in the request body or keep the existing name
item.price=req.body.price || item.price; //update the price if provided in the request body or keep the existing price

return res.json(item);})//route to update an item by name

router.delete(`/:name`,(req,res)=>{  //route to delete an item by name
    const itemName=req.params.name; //get the item name from the URL parameters
    const itemIndex= items.findIndex(item=>item.name===itemName); //find the index of the item in the array
    if(itemIndex===-1){ //if not found return 404
        return res.status(404).json({error:`Item not found`});
    }
    items.splice(itemIndex, 1); //remove the item from the array
return res.json({ message: 'Deleted' });
});

module.exports=router; 