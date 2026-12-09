import { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router";
import { createSnow, showSnow } from "pure-snow.js";
import ConfettiComponent from "./Confetti";
import { activities } from "./activities";
import { publicAsset } from "./assetUrl";

const DayPage = () => {
  const params = useParams();
  const id = params.dayId;

  const [isBoxOpen, setIsBoxOpen] = useState(false);
  const [showJoke, setShowJoke] = useState(false);

  // show answer after pressing space
  useEffect(() => {
    createSnow();
    showSnow(true);
  }, []);

  const [showConfetti, setShowConfetti] = useState(false);

  const openBox = () => {
    setShowConfetti(true);
    setIsBoxOpen(true);
    // Reset trigger after a short delay
    setTimeout(() => {
      setShowConfetti(false);
    }, 100);
    setTimeout(() => {
      setShowJoke(true);
    }, 700);
  };

  // There is only one box now, so closing the joke has to put it back --
  // otherwise the page is left with nothing to click.
  const closeJoke = () => {
    setShowJoke(false);
    setIsBoxOpen(false);
  };

  const navigate = useNavigate();

  if (!id) {
    return <div>Invalid day</div>;
  }

  return (
    <div>
      <ConfettiComponent
        trigger={showConfetti}
        particleCount={500}
        spread={100}
      />
      <div
        id="snow"
        style={{
          height: "100vh",
          width: "100vw",
          position: "fixed",
          top: 0,
        }}
      />
      <div
        style={{
          borderImage: `url("${publicAsset(
            "christmas-presents.png"
          )}") 50% 0 50% 0% repeat`,
          borderTopWidth: "70px",
          borderBottomWidth: "70px",
          borderColor: "#ef4444", // red-500
          height: "100svh",
          borderStyle: "solid",
          width: "100svw",
        }}
      >
        <div
          style={{
            display: "flex",
            height: "100%",
            position: "relative",
          }}
        >
          <h1
            onClick={() => navigate("/")}
            style={{
              fontSize: "8rem", // text-9xl
              opacity: 0.45,
              padding: "1.5rem", // p-6
              position: "absolute",
              cursor: "pointer",
            }}
          >
            {id}
          </h1>
          {showJoke ? (
            <JokeScreen id={id} onClose={closeJoke} />
          ) : (
            <div
              style={{
                width: "80%",
                height: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "auto",
              }}
            >
              <div
                className={`gift-box ${isBoxOpen ? "open" : ""}`}
                onClick={openBox}
                style={{
                  backgroundImage: `url("${publicAsset("gift-box.png")}")`,
                  width: "256px",
                  height: "256px",
                  cursor: "pointer",
                  filter:
                    "hue-rotate(120deg) saturate(0.5) brightness(1.1) contrast(1.1)",
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DayPage;

function JokeScreen({ id, onClose }: { id: string; onClose: () => void }) {
  const dayActivity = activities.find(
    (activity) => activity.id === parseInt(id)
  );
  const joke = dayActivity?.joke;

  const question = joke?.q;
  const answers = useMemo(() => (joke ? [joke.a].flat() : []), [joke]);

  const [answer, setAnswer] = useState<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === " ") {
        setAnswer((oldAnswer) => answers.slice(0, oldAnswer.length + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [answers]);
  return (
    <div
      style={{
        width: "100svw",
        height: "100%",
        display: "grid",
        placeItems: "center",
        alignSelf: "center",
        position: "relative",
      }}
    >
      <h1
        style={{
          position: "absolute",
          top: 0,
          opacity: 0.45,
          textAlign: "center",
          fontSize: "3.75rem",
          paddingTop: "4rem",
          paddingInline: "2rem",
        }}
      >
        Jokes
      </h1>
      <button
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          opacity: 0.45,
          textAlign: "center",
          fontSize: "3.75rem",
          paddingTop: "4rem",
          marginRight: "4rem",
          background: "none",
          color: "white",
          width: "fit-content",
        }}
        onClick={onClose}
      >
        X
      </button>
      <div
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <p
          style={{
            fontSize: "3.75rem", // text-6xl
          }}
        >
          {question}
        </p>
        {answer.map((row, idx) => {
          return (
            <p
              key={idx}
              style={{
                fontSize: "3.25rem",
                // text-4xl
                fontWeight: "bold",
                marginTop: "6rem",
              }}
            >
              {row}
            </p>
          );
        })}
      </div>
    </div>
  );
}
