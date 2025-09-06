import Buttons from "@/components/Buttons";
import Header from "@/components/Header";
import Hero from "@/components/Hero";

import Mission from "@/components/Mission";
import Productcard from "@/components/Productcard";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
            <div className="">
               
                   <div className="P-15">  <Productcard price = "UGX 10.000" description =" THIS IS MY APPLE WATCH"/></div>
                    
                 <Buttons title = "DOWNLOAD" title1 = "GET ME STARTED"  color ="red"/>
             
             
                <Header/>
                 <Mission/>
                 <Hero/>

                  </div>)
};







