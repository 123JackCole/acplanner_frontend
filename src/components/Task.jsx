function Task(props) {
  let text = props.message;

  let boxes = [];
  for (let i = 0; i < props.num_of_boxes; i++) {
    boxes.push(
      <input
        key={i}
        name={i}
        type="checkbox"
        checked={Boolean(props.checked?.[i])}
        onChange={(event) => props.onChange(event, props.name)}
      />
    );
  }

  return (
    <div className="row">
      <div className="col-md-12">
        <hr />
        <div className="text-center">
          {text}
          <br></br>
          {boxes}
        </div>
      </div>
    </div>
  );
}

export default Task;
