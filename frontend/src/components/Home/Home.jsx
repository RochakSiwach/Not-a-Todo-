import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="content">

      <div className="space">

        {/* OUTER ORBIT */}

        <div className="second-orbit">

          <div className="rotating-orbit">

            <div className="orbit-object object1">
              <span className="item-content">📚</span>
            </div>

            <div className="orbit-object object2">
              <span className="item-content">📝</span>
            </div>

            <div className="orbit-object object3">
              <span className="item-content">☕</span>
            </div>

            <div className="orbit-object object4">
              <span className="item-content">⏰</span>
            </div>

          </div>

        </div>


        {/* INNER ORBIT */}

        <div className="orbit">

          <div className="rotating-orbit">

            <div className="orbit-object object1">
              <span className="item-content">🖊️</span>
            </div>

            <div className="orbit-object object2">
              <span className="item-content">📓</span>
            </div>

            <div className="orbit-object object3">
              <span className="item-content">📄</span>
            </div>

            <div className="orbit-object object4">
              <span className="item-content">✏️</span>
            </div>

          </div>


          {/* CENTER */}

          <div className="center-object">
            NOT A TODO
          </div>

        </div>

      </div>

    </div>
  );
};

export default Home;