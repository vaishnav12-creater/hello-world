import './ComponentB.css';
function ComponentB() {
    function TestB() {
        alert("Hello from Component B!");
    }

    return (
        <>
         <div className="compB">
        <h1>Hello from Component B!</h1>
        </div>
        <button onClick ={TestB}>click from B</button>

        </>
    );

}

export default ComponentB;