import http  from  'http'
import { hello } from './hello.js'
import moment from 'moment'

// MATERI 

// const server = http.createServer((req, res) => {      // Syarat server bisa jalan 
//     res.statusCode = 200;                            
//     res.setHeader('Content-Type', 'text/plain');
//     res.write('Hello, World!');
//     res.end();
// }).listen(3000);

// const server = http.createServer((req, res) => {      
//     res.statusCode = 200;                            
//     res.setHeader('Content-Type', 'application/json');
//     res.write(moment().calendar());
//     res.end();
// })

// const server = http.createServer((req, res) => {      
//     res.statusCode = 200;                            
//     res.setHeader('Content-Type', 'application/json');
//     res.write(JSON.stringify({
//         status: "success",
//         data: {
//             message: hello,
//             time: moment().calendar()
//         }
//     }));
//     res.end();
// })

// TUGAS ******

// const server = http.createServer((req, res) => {
//     const url = req.url     
//     res.statusCode = 200;                            
//     res.setHeader('Content-Type', 'application/json');
//     if (url === '/xena') {
//         res.write("Muhammad Xena Revanda")
//     }
//     if (url === '/javar') {
//         res.write("Akhmad Javar Baharrudin")
//     }
//     if (url === '/hasna') {
//         res.write("Hasna Nur Khalida")
//     }
//     if (url === '/Baha') {
//         res.write("Muhammad Baharudin Ghifari")
//     }
//     if (url === '/agus') {
//         res.write("Agus Setiawan") 
//     }
//     if (url === '/latifa') {
//         res.write("latifa Nur Ramadhani") 
//     }
//     if (url === '/arif') {
//         res.write("Arif Hidayatulloh")
//     }
//     if (url === '/nur') {
//         res.write("Nur Rahmadtulloh")
//     }
//     if (url === '/sri') {
//         res.write("Sriyati")
//     }
//     if (url === '/wandi') {
//         res.write("Wandi")
//     }
//     res.end();
// })

// const server = http.createServer((req, res) => {
//     const url = req.url    
//     let reponseText = ""
//     res.statusCode = 200;                            
//     res.setHeader('Content-Type', 'application/json');

//     switch (url) {
//         case '/xena':
//             reponseText = "Muhammad Xena Revanda"
//             break;
//         case '/javar':
//             reponseText = "Akhmad Javar Baharrudin"
//             break;
//         case '/hasna':
//             reponseText = "Hasna Nur Khalida"
//             break;
//         case '/Baha':
//             reponseText = "Muhammad Baharudin Ghifari"
//             break;
//         case '/agus':
//             reponseText = "Agus Setiawan"
//             break;
//         case '/latifa':
//             reponseText = "Latifa Nur Ramadhani"
//             break;
//         case '/arif':
//             reponseText = "Arif Hidayatulloh"
//             break;
//         default:}
//         res.write(reponseText)
//         res.end();
// })

const server = http.createServer((req, res) => {
    const url = req.url
    res.statusCode = 200;                            
    res.setHeader('Content-Type', 'application/json');

    if (url === '/xena') {
        res.end(JSON.stringify({
            status: "success",
            data: {
                message: "Muhammad Xena Revanda"
            }
        }))
    } else if (url === '/javar') {
        res.end(JSON.stringify({
            nickname: "Muxe",
            role: "Maksman and figther",
        }))
    } 
    res.end();
})



const hostname = '127.0.0.1';
const port = 3000;
server.listen(port, hostname, () => {
  console.log(`Server running at ${hostname}:${port}`);
});