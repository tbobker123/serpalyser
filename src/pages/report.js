import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import 'bootstrap/dist/css/bootstrap.css';
import ReportTemplate from '@/components/ReportTemplate';
import Data from '@/components/Data';
import Navigation from '@/components/Nav';



export default function Report(obj){
  return (
    <>
    <main className="container-fluid justify-content-center p-0 m-0">
      <Navigation />
      <div className="container-fluid mt-4 p-3">
        {obj.error ? (
          <><h2 className="text-center">Report not found</h2></>
        ) : (
          <Data apiResponse={obj.apiResponse} />
        )}
        
      </div>
    </main>
    <footer className="mt-4 text-center p-5">
      &copy; Serpalyser.com 2023 a <a title="Serpalyser.com a Flipsnap.net tool" href="https://flipsnap.net">Flipsnap.net</a> tool
    </footer>
    </>
  )
}


export async function getServerSideProps(context) {
  const fs = require('fs')
  const report_name = context.query.report;
  const path = `reports/${report_name}.json`;

  try {
    if (fs.existsSync(path)) {
      const fileData = fs.readFileSync(path, 'utf8');
      const apiResponse = JSON.parse(fileData);
      return {
        props:{
          apiResponse
        }
      }
    } else {
      return {
        props:{
          error: 'file doesnt exist'
        }
      }
    }
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}