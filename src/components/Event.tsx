import { useState } from "react";
import "../styles/Event.scss";

import type { EventType } from "../shared.types";

function Event({ selectedEvent }: { selectedEvent: EventType }) {
  const [isActive, setIsActive] = useState(true);
  const workflowAddEnabled = useState(true);

  return (
    <>
      <div className="content-wrapper">
        <div className="header">
          <div className="header-start">
            <div className="event-logo">
              <img src={selectedEvent.icon} alt="Event logo" />
            </div>
            <div className="event-info">
              <h1 className="page-heading">{selectedEvent.title}</h1>
              <p>{selectedEvent.date}</p>
              <p>{selectedEvent.location}</p>
            </div>
          </div>
          <div className="header-end">
            <button>Edit event</button>
          </div>
        </div>

        <div className="section" id="1">
          <h2 className="page-subheading">Event setup guide</h2>
          <p>
            See the available list of modules below. We suggest that you start
            with the attendee module.
          </p>
        </div>

        <div className="accordion-group">
          <div className="accordion" id="attendee">
            <div
              className="accordion-header"
              onClick={() => setIsActive(!isActive)}
            >
              <div className="left">
                <img src="/assets/attendee.svg" alt="Attendee icon" />
                <h3 className="admin-section-heading">Attendee</h3>
              </div>
              {isActive ? (
                <i className="icon chevron-up"></i>
              ) : (
                <i className="icon chevron-down"></i>
              )}
            </div>
            {isActive && (
              <div className="accordion-content">
                <div className="step">
                  <h4 className="subsection-heading">
                    Step 1: <span>Base settings.</span>
                  </h4>
                  <div className="row grid-col-1">
                    <div className="card">
                      <div className="row grid-col-4">
                        <div className="col">
                          <div className="title">
                            <h5>General</h5>
                          </div>
                          <p className="description">
                            Define Attendee types & attributes
                          </p>
                        </div>
                        <div className="col">
                          <div className="title">
                            <h5>Title</h5>
                          </div>
                          <p className="description">
                            Description that explains the value goes here.
                            Description that explains the value goes here.
                          </p>
                        </div>
                        <div className="col">
                          <div className="title">
                            <h5>Title</h5>
                          </div>
                          <p className="description">
                            Description that explains the value goes here.
                            Description that explains the value goes here.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="step">
                  <h4 className="subsection-heading">
                    Step 2: <span>Build registration workflows.</span>
                  </h4>
                  <div className="row grid-col-3">
                    <div className="card">
                      <div className="row">
                        <div className="col">
                          <div className="title">
                            <i className="icon logic-arrow"></i>
                            <h5>Attendee Registration</h5>
                          </div>
                          <p className="description">
                            Start by creating a general registration workflow
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="card">
                      <div className="row">
                        <div className="col">
                          <div className="title">
                            <i className="icon logic-arrow"></i>
                            <h5>Attendee Registration</h5>
                          </div>
                          <p className="description">
                            Start by creating a general registration workflow
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="card">
                      <div className="row">
                        <div className="col">
                          <div className="title">
                            <i className="icon logic-arrow"></i>
                            <h5>Attendee Registration</h5>
                          </div>
                          <p className="description">
                            Start by creating a general registration workflow
                          </p>
                        </div>
                      </div>
                    </div>
                    {workflowAddEnabled && (
                      <div className="card card-add">
                        <i className="icon add-circle-outline"></i>
                        <p className="description">Add Registration Workflow</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="step">
                  <h4 className="subsection-heading">
                    Step 3: <span>Design post-registration experiences.</span>
                  </h4>
                  <div className="row grid-col-3">
                    <div className="card">
                      <div className="row">
                        <div className="col">
                          <div className="title">
                            <i className="icon computer"></i>
                            <h5>Attendee Portal</h5>
                          </div>
                          <p className="description">
                            Manage the portal that attendees will see after
                            they've register for your event.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Event;
