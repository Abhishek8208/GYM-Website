import React from "react";

const WorkoutSessions = () => {
  return (
    <section className="workout_session">
      <div className="wrapper">
        <h1>TOP WORKOUT SESSION</h1>
        <p>
          Push your limits and unleash your strength with our high-intensity
          workout programs designed for maximum results.
        </p>
        <img src="/img5.jpg" alt="workout" />
      </div>

      <div className="wrapper">
        <h1>FEATURED BOOTCAMPS</h1>
        <p>
          Join our specialized bootcamps to build endurance, burn fat, and gain
          muscle in a motivating group environment.
        </p>

        <div className="bootcamps">
          <div>
            <h4>Full Body Strength Training</h4>
            <p>
              A power-packed session focusing on all major muscle groups to help
              you get stronger and leaner.
            </p>
          </div>

          <div>
            <h4>HIIT Cardio Blast</h4>
            <p>
              Burn calories fast with high-intensity interval training for
              improved stamina and endurance.
            </p>
          </div>

          <div>
            <h4>Core & Abs Shred</h4>
            <p>
              Sculpt your midsection with targeted exercises for a strong and
              defined core.
            </p>
          </div>

          <div>
            <h4>Functional Fitness Bootcamp</h4>
            <p>
              Improve strength, balance, and mobility with workouts inspired by
              real-life movements.
            </p>
          </div>

          <div>
            <h4>Yoga Flex & Flow</h4>
            <p>
              Enhance flexibility, reduce stress, and improve posture with a mix
              of yoga flows and stretching.
            </p>
          </div>

          <div>
            <h4>Boxing & Conditioning</h4>
            <p>
              Build power, speed, and endurance through boxing drills and
              high-intensity conditioning exercises.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkoutSessions;
