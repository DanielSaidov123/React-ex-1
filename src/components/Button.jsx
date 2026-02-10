import "./Button.css";

export default function Button({ children, onClick, style }) {
  return (
    <button className={`btn ${style}`} onClick={onClick}>
      {children}
    </button>
  );
}
