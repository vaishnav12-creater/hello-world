import './ComponentA.css';
function ComponentA()
 {
    function TestA()
     {
        alert("Hello from Component A!");
    }

    return (
        <>
        <div className="compA">
        <h1>Hello from Component A!</h1>
        </div>
        <button onClick ={TestA}>click from A</button>

        </>
    );

}

export default ComponentA;