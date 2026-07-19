
alert('welcome our educational website');
prompt('want to use free,please give your email');
confirm('allow notifation from ths website');
function loginbtn() {
    let username=document.getElementById("num1").value;   
    let password=document.getElementById("num2").value;
    let confirmation=document.getElementById("num3").value;
    if (username=== "sawera yousaf" && password=== "1234") {
        alert("login successful!");
    }
    else{
        alert('invalid username or password');
    }
}
       function addstdnt() {
        alert('Add student')
        }
       function viewstdnt(){
        alert('student portal open')
        }
       function logout(){
        alert('logout successful')
         }