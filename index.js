import express, { json } from 'express';

const PORT = 8000;

const app = express();
app.use(json());

let books = [
 { id: 1, title: "Egri csillagok", author: "Gárdonyi Géza", available: 3 },
 { id: 2, title: "Pál utcai fiúk", author: "Molnár Ferenc", available: 2 },
 { id: 3, title: "Tüskevár", author: "Fekete István", available: 4 },
 { id: 4, title: "Harry Potter", author: "J K Rowling", available: 0 }
];

//GET összes könyv
app.get("/books", (req, res)=>{
    if(books.length==0){
        return res.status(200).json({msg:"Nincsenek elérhető könyvek"})
    }
    res.status(200).json(books)
})

//POST
app.post("/books", (req, res)=>{
    const {id, title, author, available} = req.body
    const itemIndex = books.findIndex(obj=>obj.id==id)
    if(itemIndex==-1){
        books.push({id, title, author, available})
        return res.status(201).json({msg:`Könyv hozzáadva! Cím: ${title}, Szerző: ${author}, Elérhető darab: ${available}`})
    }else{
        return res.status(404).json({msg:"Nem sikerült hozzáadni a könyvet!"})
    }
})

//DELETE
app.delete("/books/:id", (req, res)=>{
    const {id} = req.params
    const itemIndex = books.findIndex(obj=>obj.id==id)
    if(itemIndex==-1){
            res.status(404).json({msg:`Hibás id: ${id}!`})
        }else{
            books=books.filter(obj=>obj.id!=id)
            res.status(200).json({msg:`Sikeres törlés! ${books[itemIndex].author}: ${books[itemIndex].title}`})
        }
})

//PATCH kikölcsönzés
app.patch("/books/borrow/:id", (req, res)=>{
    const {id} = req.params
    const itemIndex = books.findIndex(obj=>obj.id==id)
    if(itemIndex==-1){
        res.status(404).json({msg:`Nincsen ilyen könyv!`})
    }else if(books[itemIndex].available<1){
        res.status(400).json({msg:`Nincs több elérhető példány`})
    }else{
        books[itemIndex].available-=1
        res.status(200).json({msg:`Kikölcsönözve: ${books[itemIndex].title}, elérhető még ${books[itemIndex].available} darab!`})
    }
})

//PATCH visszahozás
app.patch("/books/return/:id", (req, res)=>{
    const {id} = req.params
    const itemIndex = books.findIndex(obj=>obj.id==id)
    if(itemIndex==-1){
        res.status(404).json({msg:`Nincsen ilyen könyv!`})
    }else{
        books[itemIndex].available+=1
        res.status(200).json({msg:`Visszahozva: ${books[itemIndex].title}, elérhető még ${books[itemIndex].available} darab!`})
    }
})

//GET books available
app.get("/books/available", (req, res)=>{
    const availableSum = books.reduce((acc, obj)=>obj.available + acc, 0)
    if(availableSum == 0){
        res.status(200).json({msg:"Jelenleg nincsen elérhető könyv!"})
    }else{
        res.status(200).json(books.filter(obj=>obj.available>0))
    }

})













app.listen(PORT, ()=>console.log(`server listening on port ${PORT}`))