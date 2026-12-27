const Event = (props) => {
  const images = (props.images ?? []).map((image) => (
    <img src={image} alt={props.event} key={image} />
  ));

  return (
    <div className="row">
      <div className="col-md-12">
        <hr />
        <div className="text-center">
          {props.event}
          <br />
          {images}
        </div>
      </div>
    </div>
  );
};

export default Event;
