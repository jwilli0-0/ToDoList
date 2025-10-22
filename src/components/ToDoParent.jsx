
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Stack from 'react-bootstrap/Stack';



let ToDoParent = () => {
    const tasks = [];
    let temp = document.getElementById("listTasks");
    
    

    function addTask() {
        let a = document.getElementById("taskInput");
        let b = "None";
        if(a !== null) {
            b = a.value;}

        tasks.push(b);

        console.log(tasks);
        document.getElementById("taskInput").value = " ";
        document.getElementById("taskInput").placeholder = "Enter your task";
        document.getElementById("listTasks").innerText = tasks.join("\n");
    }

    

    return(
        <div>
            <div><h2>To Do List</h2></div>

            <div>
                <Stack direction="horizontal" gap={2}>
                    <Button variant="secondary" onClick={addTask}>add</Button>
                    <Form.Control id="taskInput" placeholder="Enter your task" aria-describedby="basic-addon1"></Form.Control>
                </Stack>
                </div>

                <Stack>
                    <div id="listTasks"></div>
                </Stack>
        </div>
    )
}

export default ToDoParent