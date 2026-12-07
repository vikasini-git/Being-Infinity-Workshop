const express=require("express");
const app= express();
const port= process.env.PORT || 3000;

app.use(express.json());

const users=[
    {
        "id":1,
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "id":2,
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    },
    
]

var newid=3;

app.get("/api/users",function(req,res){
    if(users.length===0){
        res.status(200).json({
            "Message":"0 users found"
        })
    }
    res.status(200).json(users);
});

app.get("/api/users/randomuser",function(req,res){
    const randomIndex = Math.floor(Math.random()*users.length);
    return res.status(200).json(users[randomIndex]);
});

app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(400).json({"Message":"User not found"});
    }
    res.status(200).json(users[index]);
});

function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id==id){
            return i;
        }
    }
    return -1;
}

app.post("/api/users",function(req,res){
    // console.log(req.body);
    if(!req.body.name){
        res.status(400).json({"Message":"Name is required"});
    }

    const newUser = {
        "id": newid++,
        "name": req.body.name,
        "gender": req.body.gender,
        "image": req.body.image
    }
    users.push(newUser);
    return res.status(201).json({
        "Message":"User added successfully",
        newUser
    });
});

app.patch("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(400).json({"Message":"User not found"});
    }
    if(req.body.name){
        users[index].name=req.body.name;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    if(req.body.image){
        users[index].image=req.body.image;
    }
    return res.status(200).json({
        "Message":"User updated successfully",
        user:users[index]
    });
});

app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(400).json({"Message":"User not found"});
    }
    const deletedUser=users[index];
    users.splice(index,1);
    return res.status(200).json({
        "Message":"User deleted successfully",
        user:deletedUser
    });
});

app.use(express.static("frontend"));

app.listen(port,function(){
    console.log("server is running on port: http://localhost:"+port);
});