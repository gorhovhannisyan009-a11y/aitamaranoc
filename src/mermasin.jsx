import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

export default function Mermasin() {
  return (
    <>
      <header>
        <div className='relative'>
          <img className="w-full h-screen object-cover" src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Ffirst_image.jpg&w=1920&q=75" alt="" />
          <div className='absolute flex top-0 justify-center gap-[200px] w-full pt-[20px]'>
            <div>
              <img src="https://amaranoc.am/images/light-logo.svg" alt="" />
            </div>
            <div className='flex gap-[60px] text-white'>
              <Link to="/"><b>Գլխավոր</b></Link>
              <Link to="/zexcher"><b>Զեղչեր</b></Link>
              <Link to="/carayutyunner"><b>Ծառայություններ</b></Link>
              <Link className='underline decoration-orange-500' to="/mermasin"><b>Մեր մասին</b></Link>
            </div>
            <div>
              <input className='p-[10px] rounded-[30px]' type="text" placeholder='Որոնում' />
            </div>
          </div>
        </div>
      </header>
      <br /><br /><br />
      <main className='flex flex-col gap-[100px]'>
        <div className='flex justify-center w-full gap-[100px]'>
          <img className='w-[700px] rounded-[30px]' src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fabout_us.jpg&w=1920&q=75" alt="" />
          <div className='flex flex-col gap-[30px]'>
            <h1 className='text-[40px]'>Մեր մասին</h1>
            <p className='w-[400px] h-[300px] overflow-y-auto'>Amaranoc.am-ը վստահության, հավատարմության և գերազանցության ձգտման պատմություն է: Հանդիսանալով ամառանոցների վարձակալության ոլորտում համար մեկ ընկերությունը, մենք ձեզ առաջարկում ենք շքեղ առանձնատների, քոթեջների, վիլլաների և ամառանոցների լայն ու բազմազան ընտրություն; Մեր հիմնական առաքելությունն է սպասարկել մեր հաճախորդներին ամենաբարձր մակարդակով՝ ստեղծելով հարմարավետության և շքեղության մթնոլորտ մեր յուրաքանչյուր առանձնատանը:Մեր նվիրվածությունը և մանրուքների հանդեպ ուշադրությունը երաշխավորում է հիշարժան հանգիստ Հայաստանի ամենահիասքանչ ամառանոցներում</p>
          </div>
        </div>
        <div className='flex justify-center w-full gap-[100px]'>
          <div className='flex flex-col gap-[30px]'>
            <h1 className='text-[40px]'>Մեր թիմը</h1>
            <p className='w-[400px] h-[300px] overflow-y-auto'>Շուրջ 20 մասնագետներից բաղկացած մեր պրոֆեսիոնալ թիմն իր աշխատանքն իրականացնում է փայլուն հմտությամբ՝ բավարարելու անգամ ամենաքմահաճ հաճախորդի կարիքները: Շնորհիվ ոլորտում ունեցած մեր անգնահատելի փորձի, մեր նպատակն է անմոռանալի պահեր ստեղծել մեր հյուրերի համար: Մենք պարզապես չենք ստեղծում ժամանց, մենք ստեղծում ենք պատմություններ, և յուրաքանչյուր առանձնատուն (որոնք դուք տեսնում եք մեր կայքում) այդ պատմության մի մասն է: Օրեցօր ընդլայնվելով՝ մենք ձգտում ենք նորագույն չափանիշներ սահմանել ոլորտում և որ ամենակարևորն է մենք օր օրի հստակ ու կայուն քայլերով շարժվում ենք առաջ՝ բարելավելով մեր երկրում սպասարկման ոլորտը՝ շքեղ առանձնատները հասանելի դարձնելով բոլորին:</p>
          </div>
          <img className='w-[700px] rounded-[30px]' src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fteam.jpg&w=1920&q=75" alt="" />
        </div>
        <div>
          <img className='w-full h-screen object-cover' src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fsecond.jpg&w=1920&q=75" alt="" />
        </div>
        <div className='flex justify-center w-full gap-[100px]'>
          <img className='w-[700px] rounded-[30px]' src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Famaranoc.jpg&w=1920&q=75" alt="" />
          <div className='flex flex-col gap-[30px]'>
            <h1 className='text-[40px]'>Ինչու համագործակցել <br /> amaranoc.am -ի հետ</h1>
            <p className='w-[400px] h-[300px] overflow-y-auto'>Amaranoc.am-ի ընտրությունը երաշխավորում է շքեղության, անհատականացված սպասարկման բարձր մակարդակ և իհարկե վստահության հիմքի վրա կառուցված կայուն համագործակցություն. Գերազանցության հանդեպ մեր բարձր ձգտումը և հավատարմությունը, էքսկլուզիվ առաջարկների լայն ընտրությունը և մեր յուրաքանչյուր հյուրի նախասիրությունների նկատմամբ մանրակրկիտ ուշադրությունը մեզ առանձնացնում են ոլորտում բոլորից՝ դարձնելով առաջատար; Մենք առաջարկում ենք որակ և ստեղծում ենք հարմարավետության բարձր զգացում, որոնք գերազանցում են ձեր բոլոր սպասելիքները; Մենք բարձր ենք գնահատում մեր գործընկերների և մեր հաճախորդների վստահությունը: Այդ վստահությունը մեր ընկերության հիմքն է: Մենք խորապես հակված ենք այն գաղափարին, որ մեր առանձնատներում անցկացրած յուրաքանչյուր պահը պետք է լինի առանձնահատուկ: Մեր գործընկերների և հաճախորդների վստահությունը մեր կարևորագույն արժեքն է, իսկ ամենաբարձր մակարդակով սպասարկումը մեր ընդհանուր նպատակը:</p>
          </div>
        </div>
        <div className='flex justify-center w-full gap-[100px]'>
          <div className='flex flex-col gap-[30px]'>
            <h1 className='text-[40px]'>Մարքեթինգ</h1>
            <p className='w-[400px] h-[300px] overflow-y-auto'>Amaranoc.am-ում մենք գիտակցում ենք մարքեթինգի առանցքային դերը ամառանոցների վարձակալության ոլորտում; Մեր ռազմավարական մարքեթինգային նախաձեռնությունները ներառում են էքսկլյուզիվ համագործակցություններ և շեշտադրում են մեր ամառանոցների եզակի առանձնահատկությունները. 10 մասնագետից բաղկացած մեր պրոֆեսիոնալ մարքեթինգի թիմը աշխատում է բարձր պատասխանատվությամբ և նվիրումով, որպեսզի դուք միշտ առաջինը տեղեկացված լինեք լավագույն առաջարկների մասին.</p>
          </div>
          <img className='w-[700px] rounded-[30px]' src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fmarketing.jpg&w=1920&q=75" alt="" />
        </div>
        <div className='flex justify-center w-full gap-[100px]'>
          <img className='w-[700px] rounded-[30px]' src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fhistory.jpg&w=1920&q=75" alt="" />
          <div className='flex flex-col gap-[30px]'>
            <h1 className='text-[40px]'>Մեր պատմությունը</h1>
            <p className='w-[400px] h-[300px] overflow-y-auto'>Amaranoc.am - ը հիմնադրվել է 2023 թվականի հուլիսի 1-ին և հենց այդ օրվանից սկսած մինչ օրս մենք չենք դադարում զարմացնել մեր հաճախորդներին և գոհացնել մեր գործընկերներին; Մենք հպարտ ենք, որ այս նախագիծը մեր ողջ թիմի համատեղ ջանքերի արդյունքն է և հանդիսանում է Hasce.am անշարժ գույքի ընկերության ամենակարևոր մաս: Յուրաքանչյուր քայլ ամրապնդել է մեր հիմնադիր սկզբունքները և առաջ է մղել մեզ ձեռք բերել անուն, որին վստահում են բոլորը. Եվ եթե դուք այստեղ եք, հավատացած եղեք, որ ամեն ինչ դեռ առջևում է.</p>
          </div>
        </div>
        <div>
          <img className='w-full h-screen object-cover' src="https://amaranoc.am/_next/image?url=%2Fimages%2Fabout-us%2Fthird.jpg&w=1920&q=75" alt="" />
        </div>
        <div className='flex flex-col gap-[50px] justify-center w-full items-center'>
          <h1 className='text-[40px]'>Կարծիքներ</h1>
          <div className='flex gap-[100px]'>
            <div>
              <p><b>Gurgen</b></p>
              <p>Thanks for providing great service👍👍</p>
            </div>
            <div>
              <p><b>Armine</b></p>
              <p>🥰 Очень довольна, Они очень помогли <br /> мне с выбором дома, и дом был просто <br /> замечательным.</p>
            </div>
            <div>
              <p><b>Aghajanyan Zara</b></p>
              <p>Ավելի իդեալական չէր կարա լիներ</p>
            </div>
            <div>
              <p><b>Monika Sargsyan</b></p>
              <p>Հիասքանչ սպասարկում😍</p>
            </div>
          </div>
          <div className='flex gap-[30px]'>
            <button className='text-white bg-orange-600 w-[200px] p-[15px] border-orange-600 rounded-[30px]'>Թողնել կարծիք</button>
            <p>Տեսնել բոլորը</p>
          </div>
        </div>
      </main>
      <br /><br /><br />
      <section className='relative'>
        <img className='w-full h-[85vh] object-cover' src="https://amaranoc.am/images/footer/home-add-application.png" alt="" />
        <div className='bg-gray-500 rounded-[50px] h-[300px] absolute top-0 mt-[150px] flex flex-col gap-[40px] justify-center items-center w-full'>
          <h1 className='text-[45px] text-white'>Տեղադրել հայտարարություն</h1>
          <p className='text-white'><b>Մուտքագրեք Ձեր տվյալները նշված դաշտերում և մենք կկապնվենք Ձեզ հետ</b></p>
          <div className='flex gap-[20px]'>
            <input className='w-[300px] p-[15px] border-[2px] border-white rounded-[20px]' type="text" placeholder='Անուն Ազգանուն' />
            <input className='w-[300px] p-[15px] border-[2px] border-white rounded-[20px]' type="text" placeholder='Հեռախոսահամար' />
            <input className='w-[300px] p-[15px] border-[2px] border-white rounded-[20px]' type="text" placeholder='Էլ․ հասցե' />
            <button className='bg-orange-500 text-white w-[150px] rounded-[30px]'>Ուղարկել</button>
          </div>
        </div>
      </section>
      <footer className='bg-[#162235] w-full h-[70vh] flex flex-col'>
        <div className='flex flex-col mt-[50px] gap-[40px] justify-center items-center w-full'>
          <h1 className='text-[40px] text-white uppercase'><b>Կոնտակտներ</b></h1>
          <div className='text-white flex gap-[100px]'>
            <p><b>041-611-611</b></p>
            <p className='uppercase'><b>amaranoc.info@gmail.com</b></p>
            <Link to="https://www.instagram.com/amaranoc.am/?igshid=MzRlODBiNWFlZA%3D%3D" className='uppercase'><b>amaranoc.am</b></Link>
            <Link to="https://www.facebook.com/aamaranoc.am?mibextid=ZbWKwL" className='uppercase'><b>amaranoc.am</b></Link>
            <p className='uppercase'><b>Թումանյան 5</b></p>
          </div>
          <p className='text-white underline'>Գաղտնիության քաղաքականություն</p>
          <div className='text-white flex gap-[20px]'>
            <p>Ամառանոց ՍՊԸ</p>
            <p>|</p>
            <p>Amaranoc LLC</p>
            <p>|</p>
            <p>Амараноц OOO</p>
          </div>
        </div>
        <div className='mt-auto'>
          <img className='w-full' src="https://amaranoc.am/_next/image?url=%2Fimages%2Ffooter%2Ffooter-background.png&w=1920&q=75" alt="" />
        </div>
      </footer>
    </>
  );
}