import './Donate.css';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';

const Donate = () => {
  return (
    <div>
      <Header activePage="Donate" />
      <main>
        <h1 className='donate-title'>DONATE TO THE LIBRARY</h1>
        <div className="donate-content">
          <div width="300px">
            <h2 className="donation-title">DONATE EQUIPMENT (NEW OR USED)</h2>
            <p>Being solely volunteer run, this organization runs off donations like yours.</p>
            <p>If you have an instrument, device, or other item that you would like to donate to the library, please contact us at <a className="donate-white-link" href="mailto:synthlibraryorlando@gmail.com">synthlibraryorlando@gmail.com</a>.</p>
            <p>Donations of an instrument or other equipment is always in exchange for membership. If you have previously donated and have questions about this process, please feel free to email us or message us on the Synth Library Orlando Instagram page.</p>
            <p>If you would like to donate money instead to the library to help us afford more instruments, please do so through our secure donation link on the right. Funds are processed through Donorbox.</p>
            <p>Thank you again! We appreciate everyone who is part of supporting our operation.</p>
          </div>
          <div>
            <h2 className="donation-title">DONATE FUNDS</h2>
            <iframe frameBorder="0" title="EmbeddedContent" name="htmlComp-iframe" style={{background: '#000000', postion: 'absolute', alignContent: 'center'}} width="400px" height="800px" data-src="" src="https://www-musohealth-org.filesusr.com/html/2a5a06_a54c0a99e62a08a59d264b5eeba61bcf.html"></iframe>
          </div>
        </div>
        <Footer />
      </main>
    </div>
  );
};

export default Donate;
