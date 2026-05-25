import {
  FaRobot,
  FaUser
} from "react-icons/fa";

function MessageBubble({

  role,
  text

}) {

  return (

    <div
      className={
        role === "user"
          ? "bubble user"
          : "bubble ai"
      }
    >

      <div className="icon">

        {
          role === "user"
            ? <FaUser />
            : <FaRobot />
        }

      </div>

      <div className="text">

        {text}

      </div>

    </div>
  );
}

export default MessageBubble;