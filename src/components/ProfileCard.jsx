import "./ProfileCard.css";

import Button from './Button'
export default function ProfileCard(props) {

    let color;
    if(props.person==='student') color ='purple'
    if(props.person==='Teacher') color ='blue'
    if(props.person==='Friend') color ='green'


  return (
    <div className="card">
      <span className="avatar">{props.name[0]}</span>
      <h2 className="name">{props.name}</h2>
      <div className="description">{props.description}</div>
      <Button style={color}>Click</Button>
    </div>
  );
}
