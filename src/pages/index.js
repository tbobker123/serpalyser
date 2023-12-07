import Image from 'next/image'
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import HomeSection from '../components/HomeSection';
import Hero from '@/components/Hero';
import Nav from '@/components/Nav';

export default function Home({ files }) {
  return (
    <>
    <main className="container-fluid justify-content-center p-0 m-0">

      <Nav />
      <Hero />

      <div className="container">
        <div className="row">
          <div className="col-12 mt-5">
            <HomeSection recent={files} />
          </div>
        </div>
      </div>

    </main>
    <footer className="py-5 bg-dark pt-3 pb-3 mt-5">
      <div className="container px-4">
        <p className="m-0 text-center text-white">
          Serpalyser © 2023 &nbsp;|&nbsp;
          <a href="https://domaingenerator.app" title="domain generator app">Domain Generator</a>
          &nbsp;|&nbsp;
          <a href="https://flipsnap.net" title="Digital Marketing Blog">Flipsnap</a>
        </p>
      </div>
    </footer>
    </>
  )
}

function formatTimestamp(timestamp){

  // Create a new Date object using the timestamp
  const date = new Date(timestamp);

  // Define the desired format options
  const options = {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  };
  // Format the date using Intl.DateTimeFormat
  const formatter = new Intl.DateTimeFormat('en-UK', options);
  const formattedTimestamp = formatter.format(date);

  return formattedTimestamp;

}

export async function getServerSideProps() {

  const reportsDirectory = path.join(process.cwd(), 'reports');
  const fileNames = fs.readdirSync(reportsDirectory);

  const files = fileNames
    .filter((fileName) => fileName !== '.DS_Store')
    .map((fileName) => {
      const [nameWithTimestamp] = fileName.split('.json');
      const [name, location, wordcount_average, wordcount_median, timestamp] = nameWithTimestamp.split('_');

      const formattedName = name.replace(/-/g, ' ');

      const date = formatTimestamp(parseInt(timestamp));

      return {
        name: formattedName,
        date,
        wordcount_average,
        wordcount_median,
        location,
        fileName,
    };
  });

  return {
    props: {
      files,
    },
  };
}

