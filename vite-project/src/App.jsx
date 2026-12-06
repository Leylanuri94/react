import { BsBoxArrowUpRight } from "react-icons/bs";
import Header from "./components/header/Header";
import "./App.css";
import { TransparentBox } from "./components/transparentBox/TransparentBox";
import Boxs from "./components/boxss/Boxs";
import BoxStart from "./components/box-start/BoxStart";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import Footer from "./components/footer/Footer";
import { useEffect, useState } from "react";
const App = () => {
  const [allData, setAllData] = useState();

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setAllData(data.products);
      });
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="one">
          <div className="container">
            <div className="now">
              <div className="drop"></div>
              <span> v4.2 — Now with real-time sync </span>
            </div>
            <h1 className="built">
              The analytics platform built for
              <span>speed</span>
            </h1>
            <p>
              Stop waiting for insights. Catalyst delivers sub-second queries
              across billions of rows so your team ships decisions, not
              dashboards.
            </p>
            <div className="button">
              <div className="btn-left">
                Start Fre Trial
                <BsBoxArrowUpRight />
              </div>
              <div className="btn-right">Watch Demo</div>
            </div>
          </div>
        </section>

        <section className="second">
          <div className="container">
            <nav>
              <ul>
                <li>
                  <a className="view">Overview</a>
                </li>
                <li>
                  <a href="">Funnels</a>
                </li>
                <li>
                  <a href="">Retention</a>
                </li>
                <li>
                  <a href="">Revenue</a>
                </li>
              </ul>
            </nav>
            <TransparentBox />
            <div className="board">
              <section className="recent-pipelines">
                <div className="pipeline-header">
                  <h3>Recent Pipelines</h3>

                  <select>
                    <option>All teams</option>
                    <option>Team 1</option>
                    <option>Team 2</option>
                  </select>
                </div>

                <table>
                  <thead>
                    <tr>
                      <th>PIPELINE</th>
                      <th>EVENTS / HR</th>
                      <th>LATENCY</th>
                      <th>UPTIME</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>
                        <span className="pipeline-id p1">P1</span>
                        Checkout Funnel
                      </td>
                      <td>1.2M</td>
                      <td>34ms</td>
                      <td>99.98%</td>
                      <td>
                        <span className="status active">Active</span>
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <span className="pipeline-id p2">P2</span>
                        User Onboarding
                      </td>
                      <td>847K</td>
                      <td>52ms</td>
                      <td>99.91%</td>
                      <td>
                        <span className="status pending">Pending</span>
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <span className="pipeline-id p3">P3</span>
                        Revenue Tracker
                      </td>
                      <td>2.1M</td>
                      <td>28ms</td>
                      <td>99.99%</td>
                      <td>
                        <span className="status active">Active</span>
                      </td>
                    </tr>

                    <tr>
                      <td>
                        <span className="pipeline-id p4">P4</span>
                        A/B Experiments
                      </td>
                      <td>423K</td>
                      <td>61ms</td>
                      <td>99.87%</td>
                      <td>
                        <span className="status draft">Draft</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </section>
            </div>
          </div>
        </section>

        <section className="third">
          <div className="container">
            <h5>Performance that speaks for itself</h5>
            <div className="numbers">
              <div className="number">
                <a className="ms">42</a>
                <span>ms</span>
                <p>Average query response time across 10B+ row datasets</p>
              </div>
              <div className="number">
                <a href="">99.99</a>
                <span>%</span>
                <p>Guaranteed uptime SLA for all enterprise customers</p>
              </div>
              <div className="number">
                <a href="">10</a>
                <span>x</span>
                <p>Faster than legacy warehouses at one-tenth the cost</p>
              </div>
            </div>
          </div>
        </section>

        <section className="four">
          <div className="container">
            <p className="eng">The Engine</p>
            <h2>Everything your data team actually needs</h2>
            <div className="box">
              <Boxs />
            </div>
          </div>
        </section>

        <section className="five">
          <div className="container">
            <div className="head">
              <span>Pricing</span>
              <h2>Simple, transparent pricing</h2>
            </div>
            <div className="month">
              <div className="button">
                <div className="month-btn">Monthly</div>
                <div className="year-btn">Yearly</div>
              </div>
              <span>Save 25%</span>
            </div>
            <div className="pricing">
              {allData &&
                allData.map((item) => (
                  <BoxStart key={item.id} product={item} />
                ))}
            </div>
          </div>
        </section>

        <section className="six">
          <div className="container">
            <div className="head">
              <span>FAQ</span>
              <h2>Common questions, straight answers</h2>
            </div>
            <div className="all">
              <button>Expand All</button>
              <button>Collapse All</button>
            </div>
            <ul>
              <li>
                <p>How long does the free trial last?</p>
                <FaPlus className="icon" />
              </li>
              <li>
                <p>Can I switch plans later?</p>
                <FaPlus className="icon" />
              </li>
              <li>
                <p>What data sources do you support?</p>
                <FaPlus className="icon" />
              </li>
              <li>
                <p>Is my data secure?</p>
                <FaPlus className="icon" />
              </li>
              <li>
                <p>Do you offer onboarding support?</p>
                <FaPlus className="icon" />
              </li>
            </ul>
          </div>
        </section>

        <section className="seven">
          <div className="container">
            <div className="head">
              <span>GET STARTED TODAY</span>
              <h2>Ready to accelerate your data?</h2>
            </div>
            <p>
              Join 2,000+ teams shipping faster with sub-second analytics. Free
              for 14 days.
            </p>

            <div className="btn">
              <div className="start">
                <a href="">Start Free Trial</a>
                <FaArrowRightLong className="icon" />
              </div>
              <button>Talk to Sales</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default App;
