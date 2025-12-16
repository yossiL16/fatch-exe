// async function getFact() {
//     const res = await fetch("http://catfact.ninja/fact");
//     const data = await res.json();
//     console.log(data);
    
// }
// getFact()
// console.log("aaaa");

// fetch("http://catfact.ninja/fact", {
//     method: "GET",
//     headers: {
//         "authoriziation": "Bearer TOKEN123",
//         "Content-Type":"aplication/json"
//     }
// });

// 1

// async function fetJoke() {
//     try {
//         const res = await fetch("https://official-joke-api.appspot.com/random_joke");
//         const jock = await res.json();
//         console.log(jock.setup);
//         console.log(jock.punchline);
//     } catch (err) {
//         console.log("Failed to load joke");
//     }
// }
// fetJock()

// 2

// async function getType() {
//     try {
//     const res = await fetch("https://official-joke-api.appspot.com/random_joke");
//     const data = await res.json();
//     const allCaps =  data.type.toUpperCase()
//     console.log(allCaps);
//     } catch(err) {
//         console.log(err);   
//     }
// }
// getJock()

// 3

// async function getLengthJoke() {
//     try {
//     const res = await fetch("https://official-joke-api.appspot.com/random_joke");
//     const data = await res.json();
//     const lenPunch = data.punchline.length
//     const lenSet = data.setup.length
//     console.log(`SETUP: ${lenSet} characters, PUNCHLINE: ${lenPunch} characters`);
//     } catch (err) {
//         console.log(err);
        
//     }
// }
// getLengthJoke()

// 4

// async function ifQuestion() {
//     try {
//         const res = await fetch("https://official-joke-api.appspot.com/random_joke");
//         const data = await res.json()
//         if (data.punchline.includes("?")) {
//             console.log( "Punchline contains a question");
//         } else {
//             console.log("No question");
//         }
//     } catch (err) {
//         console.log(err);     
//     }
// }
// ifQuestion()

// 5

// async function getOneLine() {
//     try {
//     const res = await fetch("https://official-joke-api.appspot.com/random_joke");
//     const data = await res.json();
//     console.log(`${data.setup} ${data.punchline}`)
//     }
//     catch (err) {
//         console.log(err);  
//     }
// }
// getOneLine()

// 6

// async function chackDadJoke() {
//     try {
//         const res  = await fetch("https://official-joke-api.appspot.com/random_joke");
//         const data = await res.json() 
//         if (data.setup.includes("dad")) {
//             console.log( "Dad joke detected");
//         } else {
//             console.log( "Not a dad joke");
//         }
//     } catch (err) {
//         console.log(err);
//     }
// }
// chackDadJoke()

// 7

// async function getNewObject() {
//     try {
//     const res = await fetch("https://official-joke-api.appspot.com/random_joke");
//     const data = await res.json();
//     const object = {
//         id : data.id,
//         setup : data.setup,
//         punchline : data.punchline
//     }
//     console.log(object);
//     } catch (err) {
//         console.log(err);
//     }
// }
// getNewObject()

// 8

// async function sliceJoke() {
//     try {
//         const res = await fetch("https://official-joke-api.appspot.com/random_joke");
//         const data = await res.json();
//         const slice = data.setup.slice(0,20) 
//         console.log(data.setup);
//         console.log(slice);
//     } catch (err) {
//         console.log(err);
//     }
// }
// sliceJoke()

// 9

// async function reversJoke() {
//     let res = await fetch("https://official-joke-api.appspot.com/random_joke");
//     let data = await res.json();
//     let reverse = await data.punchline.split('').reverse().join('')
//     console.log(`orginal: ${statusbar.punchline}. 
//      reverse: ${reverse}`);
// }
// reversJoke()

// 10

async function get5Joke() {
    const [joke1,joke2,joke3,joke4,joke5] = await Promise.all([
        fetch("https://official-joke-api.appspot.com/random_joke").then(r => r.json()),
        fetch("https://official-joke-api.appspot.com/random_joke").then(r => r.json()),
        fetch("https://official-joke-api.appspot.com/random_joke").then(r => r.json()),
        fetch("https://official-joke-api.appspot.com/random_joke").then(r => r.json()),
        fetch("https://official-joke-api.appspot.com/random_joke").then(r => r.json())
    ]);
    let list = [joke1,joke2,joke3,joke4,joke5];
    for (j of list) {
        console.log(j);
    }
}
get5Joke()