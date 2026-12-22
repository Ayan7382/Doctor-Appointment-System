import './CircleButton.css'

function CircleButton(props){
  return(
    <span class="icon-circle">
      {props.children}
    </span>
  );
}

export default CircleButton;