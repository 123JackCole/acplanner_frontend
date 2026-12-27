import { Component } from "react";
import { api } from "../services/api";
import Task from "./Task";

class Checklist extends Component {
  constructor(props) {
    super(props);

    this.state = {
      tasks: [],
      checked: [],
    };

    this.handleClick = this.handleClick.bind(this);
  }

  handleClick(event, index) {
    const box = event.target.name;
    const checked = this.state.checked.map((boxes) => [...boxes]);
    checked[index][box] = !checked[index][box];

    this.setState({
      checked: checked,
    });

    let checklist = { ...this.props.checklist, checked_statuses: checked };

    api.checklists.putChecklist(checklist);
  }

  componentDidMount() {
    api.tasks.getTasks(this.props.checklist["id"]).then((data) => {
      this.setState({
        tasks: data,
        checked: this.props.checklist.checked_statuses,
      });
    });
  }

  render() {
    return (
      <div>
        <h4>
          {this.state.tasks.map((task, index) => (
            <Task
              message={task.name}
              num_of_boxes={task.num_of_boxes}
              key={index}
              name={index}
              onChange={this.handleClick}
              checked={this.state.checked[index]}
            />
          ))}
        </h4>
      </div>
    );
  }
}

export default Checklist;
