function createPost(){

let text =
document.getElementById("postText").value;

if(text==""){
alert("Write something first");
return;
}

let posts =
document.getElementById("posts");

let div =
document.createElement("div");

div.className="post";

div.innerHTML=`
<p>${text}</p>
<button onclick="likePost(this)">
Like (0)
</button>
`;

posts.prepend(div);

document.getElementById("postText").value="";
}

function likePost(btn){

let count =
parseInt(btn.innerText.match(/\d+/)[0]);

count++;

btn.innerText=`Like (${count})`;

}