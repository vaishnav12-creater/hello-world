import './ComponentC.css';
function ComponentC() {
    function TestC() {
        alert("Hello from Component C!");
    }

    return (
        <>
         <div className="compC">
        <h1>Hello from Component C!</h1>
        </div>
        <button onClick ={TestC}>click from C</button>

        </>
    );

}

export default ComponentC;