
let quizPassed = false;

function showWarning(){

document.getElementById("result").innerHTML=`

<h2 style="color:red;">⚠ Phishing Detected!</h2>

<p>

You clicked on a phishing email.

<br><br>

<b>Warning Signs:</b>

<ul>

<li>Fake sender email address</li>

<li>Creates urgency</li>

<li>Threatens account suspension</li>

<li>Suspicious verification link</li>

</ul>

<b>Safety Tips:</b>

<ul>

<li>Always verify the sender's email.</li>

<li>Never click suspicious links.</li>

<li>Enable Multi-Factor Authentication (MFA).</li>

<li>Report phishing emails immediately.</li>

</ul>

</p>

`;

document.getElementById("score").innerHTML = `
<h2 style="color:orange;">Safety Score</h2>

<p><b>Score:</b> 20 / 100</p>

<p style="color:red;">
You clicked on a phishing email.
Be more careful when opening emails from unknown senders.
</p>
`;

document.getElementById("progressBar").style.width = "100%";
document.getElementById("progressBar").innerHTML = "100%";


}

function resetSimulation(){

document.getElementById("result").innerHTML =
"Click the email button to start the simulation.";

document.getElementById("score").innerHTML = `
<h2>Safety Score</h2>
<p>Your score will appear here.</p>
`;

document.getElementById("progressBar").style.width = "0%";
document.getElementById("progressBar").innerHTML = "0%";

}

function changeEmail(){

let type=document.getElementById("emailType").value;

if(type=="amazon"){

document.getElementById("emailContent").innerHTML=`
<p><b>From:</b> support@amaz0n-security.com</p>
<p><b>Subject:</b> Your Account Will Be Suspended!</p>
<p>We detected unusual login activity. Verify immediately.</p>
`;

}

else if(type=="bank"){

document.getElementById("emailContent").innerHTML=`
<p><b>From:</b> security@sbi-verification.net</p>
<p><b>Subject:</b> Urgent: Verify Your Bank Account</p>
<p>Your SBI account will be blocked unless you verify it today.</p>
`;

}

else{

document.getElementById("emailContent").innerHTML=`
<p><b>From:</b> paypal-support@secure-paypal-login.com</p>
<p><b>Subject:</b> Payment Failed</p>
<p>Your payment could not be processed. Click below to update your account.</p>
`;

}

}

function checkQuiz(){

let score = 0;

let q1 = document.querySelector('input[name="q1"]:checked');
let q2 = document.querySelector('input[name="q2"]:checked');
let q3 = document.querySelector('input[name="q3"]:checked');
let q4 = document.querySelector('input[name="q4"]:checked');
let q5 = document.querySelector('input[name="q5"]:checked');

if(!q1 || !q2 || !q3 || !q4 || !q5){

document.getElementById("quizResult").innerHTML =
"<h3 style='color:red;'>Please answer all five questions.</h3>";

return;

}

if(q1.value=="b") score++;
if(q2.value=="a") score++;
if(q3.value=="b") score++;
if(q4.value=="b") score++;
if(q5.value=="a") score++;

let percentage = (score/5)*100;

let message="";

if(score==5){

message="🏆 Excellent! You have outstanding phishing awareness.";
quizPassed = true;

}
else if(score>=3){

message="👍 Good job! Keep improving your cybersecurity knowledge.";
quizPassed = true;

}
else{

message="⚠ You need more phishing awareness training.";
quizPassed = false;

}

document.getElementById("quizResult").innerHTML=`

<h2>Quiz Result</h2>

<p><b>Your Score:</b> ${score}/5</p>

<p><b>Percentage:</b> ${percentage}%</p>

<p>${message}</p>

`;

}

function generateCertificate() {

    if (!quizPassed) {
        alert("You must score at least 3 out of 5 to unlock the certificate.");
        return;
    }

    const name = document.getElementById("username").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    const today = new Date().toLocaleDateString();

    document.getElementById("certificate").innerHTML = `
        <div style="
            border:4px solid #00ff99;
            padding:30px;
            text-align:center;
            border-radius:12px;
            background:#1b2631;
            color:white;
            margin-top:20px;
        ">
            <h1>🏆 Certificate of Completion</h1>

            <p>This certifies that</p>

            <h2>${name}</h2>

            <p>has successfully completed the</p>

            <h3>Phishing Awareness Training</h3>

            <p><b>Date:</b> ${today}</p>

            <p>ScholarX Cybersecurity Internship</p>
        </div>
    `;
}
