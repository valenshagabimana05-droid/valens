import express from 'express';
import mysql from 'mysql2';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'project'
});
db.connect(err=>{
    if(err){
        throw err;
    }
    console.log('Mysql Connected...');
});
app.post('/users',(req,res)=>{
    const {names, position,gender}=req.body;
    const sql='INSERT INTO users(names, position, gender) VALUES(?,?,?)';
    db.query(sql,[names,position,gender],(err,result)=>{
        if(err){
            return res.status(500).json({message:'users are not created',err});
        }
        return res.status(201).json({message:'users are created',result});
    });
});
app.get('/users',(req,res)=>{
    const sql=`SELECT*FROM users`;
    db.query(sql,(err,result)=>{
        if(err){
        return res.status(500).json({message:'users are not retrieved',err});
        }
        return res.status(200).json({message:'users are retrievd successfull',result});
    });
});

app.get('/users/:id',(req,res)=>{
    const {id}=req.params;
    const sql=`SELECT*FROM users WHERE id=?`;
    db.query(sql,[id],(err,result)=>{
        if(err){
        return res.status(500).json({message:'users are not retrieved',err});
        }
        if(result.length === 0){
            return res.status(404).json({message:'user not found'});
            
        }
        res.status(200).json(result[0]);
});
});
app.put('/users/:id',(req,res)=>{
    const id=req.params.id;
    const{names,position,gender}=req.body;
    const sql=`UPDATE users SET names=?, position=?, gender=? WHERE id=?`;
    db.query(sql,[names,position,gender,id],(err, result)=>{
        if(err){
            return res.status(500).json({message:'users are not updated', err});
        }
        return res.status(200).json({message:'users are updated', result})
});
});
app.delete('/users/:id',(req,res)=>{
const id=req.params.id;
const sql=`DELETE FROM users WHERE id=?`;
db.query(sql,[id],(err,result)=>{
     if(err){
            return res.status(500).json({message:'users are not deleted', err});
        }
        return res.status(200).json({message:'users are deleted', result})
})
})

app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);
});