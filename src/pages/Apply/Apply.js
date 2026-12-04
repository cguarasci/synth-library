import React, { useState, useEffect } from 'react';
import './Apply.css';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import applicationsInfo from '../../utils/applications.json';

const Apply = () => {
  const [applicationsData, setApplicationsData] = useState(null);

  useEffect(() => {
    setApplicationsData(applicationsInfo);
  }, []);

  const formLink = 'https://docs.google.com/forms/d/e/1FAIpQLSfWhKX-L4MtXFn49GVEZ-Clu23JjqgYzA7KtN06II6qDtsyCg/viewform';

  return (
    <div>
      <Header activePage="Apply" />
      <main>
        <div className="apply-content" style={{background: "linear-gradient(" + applicationsData?.['color'][applicationsData?.['status']] + ", rgb(228, 211, 255), rgb(228, 211, 255), rgb(192, 152, 255))"}}>
          <div className="app-info">
            <img className={"stoplight " + [applicationsData?.['glow'][applicationsData?.['status']]]} src={process.env.PUBLIC_URL + '/images/icons/' + applicationsData?.['stoplight'][applicationsData?.['status']]} alt="Green Stoplight" />
            <h2 className="app-info-title">{applicationsData?.['title'][applicationsData?.['status']]}</h2>
          </div>
          <p style={{display: applicationsData?.status !== 2 ? 'flex' : 'none'}}>{applicationsData?.['description'][applicationsData?.['status']]}</p>
          <a className="new-window-button" href={formLink} target="_blank" rel="noopener noreferrer">OPEN IN NEW WINDOW</a>
          <iframe src={formLink + '?embedded=true'} width="100%" height="725" frameborder="0" title="Application Form">Loading…</iframe>
        </div>
        <Footer style={{width: 'fit-content'}} />
      </main>
    </div>
  );
};

export default Apply;
