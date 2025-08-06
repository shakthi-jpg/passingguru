"use client";
import React from 'react';

const TwoMonthPlan = () => (
  <>
    <div className="bg-gradient-to-r from-[#a48ee9] to-[#5737bd] min-vh-100 text-dark">
      {/* Header */}
      <header className="text-center py-5">
        <h1>Passing Guru <span className="text-gradient">60-Day Master Plan</span></h1>
        <p className="lead mt-3">
          Two phases: clear backlogs first, then conquer your semester exams—and boost your percentage above 70%.
        </p>
      </header>

      <main className="container py-4">

        {/* Phase 1: Backlog Clearance */}
        <section className="bg-white rounded-4 shadow-lg p-4 mb-5 hover-shadow">
          <div className="row align-items-start">
            {/* Text */}
            <div className="col-md-8">
              <h2 className="fw-semibold text-primary mb-3"> Phase 1: Backlog Clearance (Day 1–30)</h2>
              <ul>
                <li><strong>Days 1–10:</strong> Gather 5–10 years of past question papers. Analyze question patterns and mark the most frequently asked topics.</li>
                <li><strong>Days 11–20:</strong> Solve past papers under timed conditions. After each session, review your answers to identify common errors and knowledge gaps.</li>
                <li><strong>Days 21–25:</strong> Hold 1-on-1 doubt-clearing sessions focused on the toughest past-paper questions. Create quick-reference sheets for recurring question types.</li>
                <li><strong>Days 26–30:</strong> Conduct two full past-paper simulations with strict timing. Receive detailed feedback and a personalized improvement plan before exam day.</li>
              </ul>

            </div>
            {/* Timetable */}
            <div className="col-md-4">
              <h5 className="fw-semibold mb-2">Backlog Timetable</h5>
              <table className="table table-sm table-bordered">
                <tbody>
                  <tr>
                    <td>Day 1–10</td>
                    <td>3h concepts + 30 min breaks</td>
                  </tr>
                  <tr>
                    <td>Day 11–20</td>
                    <td>2h revision + 2h mini-mocks</td>
                  </tr>
                  <tr>
                    <td>Day 21–25</td>
                    <td>4h revision + doubt help</td>
                  </tr>
                  <tr>
                    <td>Day 26–30</td>
                    <td>4h full mocks + review</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Phase 2: Semester Exam Mastery */}
        <section className="bg-white rounded-4 shadow-lg p-4 mb-5 hover-shadow">
          <div className="row align-items-start">
            {/* Text */}
            <div className="col-md-8">
              <h2 className="fw-semibold text-primary mb-3"> Phase 2: Semester Exam Mastery (Day 31–60)</h2>
              <ul>
                <li><strong>Days 31–40:</strong> Deep dive into each semester subject. Focus on understanding fundamental concepts, review lecture notes, and compile a list of the top 20 key questions per subject.</li>
                <li><strong>Days 41–50:</strong> Use active recall techniques—teach topics aloud, create mind-maps, and solve selected past-paper questions to reinforce memory and understanding.</li>
                <li><strong>Days 51–55:</strong> Take full-length, timed mock exams for each subject. After each test, perform a detailed error analysis to pinpoint and correct weaknesses.</li>
                <li><strong>Days 56–60:</strong> Conduct a final, high-intensity review using flashcards and concise summary sheets. In the last two days, rest adequately and focus on light revision to stay fresh for exam day.</li>
              </ul>

            </div>
            {/* Timetable */}
            <div className="col-md-4">
              <h5 className="fw-semibold mb-2">Semester Timetable</h5>
              <table className="table table-sm table-bordered">
                <tbody>
                  <tr>
                    <td>Day 31–40</td>
                    <td>3h concept + 30 min flashcards</td>
                  </tr>
                  <tr>
                    <td>Day 41–50</td>
                    <td>2h practice + 1h review</td>
                  </tr>
                  <tr>
                    <td>Day 51–55</td>
                    <td>3h full mocks + 1h feedback</td>
                  </tr>
                  <tr>
                    <td>Day 56–60</td>
                    <td>2h summary + rest breaks</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

      </main>
    </div>

    {/* Styles */}
    <style jsx>{`
      .text-gradient {
        background: linear-gradient(90deg, #667eea, #764ba2);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .hover-shadow:hover {
        box-shadow: 0 12px 25px rgba(0,0,0,0.2);
      }
    `}</style>
  </>
);

export default TwoMonthPlan;
