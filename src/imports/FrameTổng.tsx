import svgPaths from "./svg-xflik4x33o";
import imgA0Bb2051Fadc69F09A89Fc20Cfbfe8F31 from "../assets/4e9ed1e0d7d7273e0aa8494187640e5b2ff45eec.png";
import imgPngtreeDoubleHappiness25919211 from "../assets/4e29f78fca70c286b0a1f7597d418ac70892f53a.png";
import imgRectangle1 from "../assets/d960b93cbb50ce549c0d11d6cfd07b80b3e5d3f9.png";
import imgRectangle2 from "../assets/96db17e59d1c6adc0d2b2754ab7b8c8338abe74a.png";
import imgRectangle3 from "../assets/81b2fe98e81429d9b05539b8767c4c81046b5f19.png";
import imgRectangle4 from "../assets/4d92759cdd8623d32262359060be09c2fc257dc8.png";
import imgRectangle6 from "../assets/8e2e776a2b6e6d963ab6ae8fa433fa8a3bc865d8.png";
import imgRectangle7 from "../assets/7a88d0ee153e3ec9cd5ddac01520dfae496e2e8d.png";
import imgRectangle8 from "../assets/e3f9b2ad270f03f53179557109aa4865b279d8a1.png";
import imgRectangle9 from "../assets/0ff9903a92eb7baacecbf1c54f5dc577648a82d8.png";
import imgRectangle10 from "../assets/46cc81df906aee28cdbca4c3206a2e8b15651e74.png";
import imgRectangle11 from "../assets/fc48fcdb31108db1dfbe75d88734b740fb0c9662.png";
import imgFrame16 from "../assets/33b64a0ad24c0ee03e06438d6a6a4752ce6c07d2.png";
import imgRectangle12 from "../assets/b1af946320f7110d087f6d5ff0fad0d6c3bdec55.png";
import imgRectangle13 from "../assets/f05717e34ad0dfec24bd587403da473a29141eb9.png";
import imgRectangle14 from "../assets/3d7a4c790fc13813da4cd36ce0160acc61219d14.png";
import imgRectangle15 from "../assets/124a94de5f274ce59047e1b195279c6df662f7a6.png";
import imgRectangle16 from "../assets/c9792c6b49a85d391dfb895b9663fd59add6d961.png";
import imgRectangle17 from "../assets/e2d4099c23071fd94c495c2fe27f0f59a554491d.png";
import imgRectangle18 from "../assets/0721715c92477f5b66930409262ff08a6b83a971.png";
import { motion } from "motion/react";

// Animation variants for image scroll effect
const imageAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const animationConfig = {
  initial: "initial",
  whileInView: "animate",
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
};

function Group2() {
  return (
    <div className="font-['Playfair_Display_SC:Regular',sans-serif] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[normal] not-italic place-items-start relative shrink-0 text-[#700] text-[20px] whitespace-nowrap">
      <p className="col-1 ml-0 mt-0 relative row-1">MẠNH HƯỞNG</p>
      <p className="col-1 ml-[247px] mt-0 relative row-1">TRÀ MI</p>
    </div>
  );
}

function ChH() {
  return (
    <div className="col-1 ml-0 mt-0 relative row-1 size-[88px]" data-name="chữ hỷ-01 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 88">
        <g id="chá»¯ há»·-01 1">
          <path d={svgPaths.p15c84780} fill="var(--fill-0, #770000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ChH1() {
  return (
    <div className="col-1 ml-[232px] mt-0 relative row-1 size-[88px]" data-name="chữ hỷ-01 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88 88">
        <g id="chá»¯ há»·-01 1">
          <path d={svgPaths.p15c84780} fill="var(--fill-0, #770000)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group3() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <p className="col-1 font-['HLT_Bickham_Script_Pro_Regular:Regular',sans-serif] italic leading-[normal] ml-[110px] mt-[20px] relative row-1 text-[#700] text-[30px] whitespace-nowrap">Weeding</p>
      <ChH />
      <ChH1 />
    </div>
  );
}

function Section() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[22px] items-center left-1/2 top-[168px] w-[320px]" data-name="section 1">
      <Group2 />
      <Group3 />
      <motion.div 
        className="h-[377px] relative shrink-0 w-[343px]" 
        data-name="a0bb2051fadc69f09a89fc20cfbfe8f3 1"
        variants={imageAnimation}
        {...animationConfig}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[108.36%] left-[-6.9%] max-w-none top-[-8.36%] w-[119.16%]" src={imgA0Bb2051Fadc69F09A89Fc20Cfbfe8F31} />
        </div>
      </motion.div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents leading-[normal] left-0 top-[2px] whitespace-nowrap">
      <p className="absolute font-['Playfair_Display_SC:Regular',sans-serif] left-0 not-italic text-[#700] text-[20px] top-[21px]">MẠNH HƯỞNG</p>
      <p className="absolute font-['Quicksand:Regular',sans-serif] font-normal left-[38px] text-[#1e1e1e] text-[13px] top-[2px]">Chú rể</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents leading-[normal] left-[238px] top-[2px] whitespace-nowrap">
      <p className="absolute font-['Quicksand:Regular',sans-serif] font-normal left-[250px] text-[#1e1e1e] text-[13px] top-[2px]">Cô dâu</p>
      <p className="absolute font-['Playfair_Display_SC:Regular',sans-serif] left-[238px] not-italic text-[#700] text-[20px] top-[21px]">TRÀ MI</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="h-[45px] relative shrink-0 w-[301px]">
      <Group />
      <div className="absolute left-[159px] size-[45px] top-0" data-name="—Pngtree—double happiness_2591921 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPngtreeDoubleHappiness25919211} />
      </div>
      <Group1 />
    </div>
  );
}

function Group4() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <p className="col-1 font-['Playfair_Display_SC:Regular',sans-serif] leading-[normal] ml-[27.5px] mt-0 not-italic relative row-1 text-[#c81212] text-[20px] tracking-[-1.2px] whitespace-nowrap">“Chúng mình kết hôn rồi !”</p>
      <div className="col-1 font-['Quicksand:Medium',sans-serif] font-medium leading-[99.97500610351562%] ml-0 mt-[48px] relative row-1 text-[#700] text-[14px] text-center w-[306px] whitespace-pre-wrap">
        <p className="mb-0">Xin chào, đây là một tấm thiệp mời đám cưới đầy ấm áp và chân thành</p>
        <p className="mb-0">
          Chúng mình muốn chia sẻ tin vui này với bạn ngay từ giây phút đầu tiên.
          <br aria-hidden="true" />
          <br aria-hidden="true" />
        </p>
        <p>Trân trọng mời bạn đến chung vui cùng chúng mình trong khoảnh khắc quan trọng nhất của cuộc đời</p>
      </div>
      <p className="col-1 font-['Quicksand:Medium',sans-serif] font-medium leading-[101.18499755859375%] ml-[0.5px] mt-[292px] relative row-1 text-[#700] text-[14px] text-center w-[306px]">Đây không chỉ là một đám cưới, mà còn là một buổi hội ngộ đầy mong đợi. Giữa muôn vàn đổi thay và những ngày tháng bận rộn, chúng tôi hy vọng có th cùng bạn sum vầy trong ngày đặc biệt này, để ôn lại kỷ niệm xưa và chia sẻ những câu chuyện vui.</p>
      <div className="col-1 ml-[126.75px] mt-[212px] relative row-1 size-[52px]" data-name="—Pngtree—double happiness_2591921 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPngtreeDoubleHappiness25919211} />
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[26px] items-center left-[calc(50%+0.5px)] top-[850px] w-[317px]" data-name="section 2">
      <Frame />
      <motion.div 
        className="h-[317px] relative shrink-0 w-full"
        variants={imageAnimation}
        {...animationConfig}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[180.2%] left-[0.08%] max-w-none top-[-34.76%] w-[120.15%]" src={imgRectangle1} />
        </div>
      </motion.div>
      <Group4 />
    </div>
  );
}

function Group17() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <motion.div 
        className="col-1 h-[273px] ml-0 mt-0 relative row-1 w-[155px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle3} />
      </motion.div>
      <motion.div 
        className="col-1 h-[273px] ml-[163px] mt-0 relative row-1 w-[155px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[118.4%] left-[-8.72%] max-w-none top-[0.13%] w-[139.04%]" src={imgRectangle4} />
        </div>
      </motion.div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[318px]">
      <motion.div 
        className="relative shrink-0 size-[318px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[165.55%] left-[-0.08%] max-w-none top-[-28.15%] w-[110.38%]" src={imgRectangle2} />
        </div>
      </motion.div>
      <Group17 />
    </div>
  );
}

function Section2() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[16px] items-center justify-center left-1/2 top-[1714px] w-[318px]" data-name="section 3">
      <p className="font-['Playfair_Display_SC:Regular',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[#c81212] text-[20px] text-center w-[min-content]">WELCOME TO OUR WEDDING</p>
      <Frame7 />
    </div>
  );
}

function MdiLightHeart({ className }: { className?: string }) {
  return (
    <div className={className || "col-1 ml-0 mt-[148.09px] relative row-1 size-[41.912px]"} data-name="mdi-light:heart">
      <div className="absolute inset-[16.67%_12.5%_12.83%_8.33%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33.1801 29.5478">
          <path d={svgPaths.p2240dd00} fill="var(--fill-0, #770000)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="col-1 h-[172.304px] ml-[14.9px] mt-0 relative row-1 w-[216.078px]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 216.078 172.304">
          <g id="Vector">
            <path d={svgPaths.p3e3b2a00} fill="#666666" />
            <path d={svgPaths.p224f5300} fill="#666666" />
            <path d={svgPaths.p3a0cb100} fill="#666666" />
            <path d={svgPaths.p11477600} fill="#666666" />
            <path d={svgPaths.p3ed8c980} fill="#666666" />
            <path d={svgPaths.p3ee16900} fill="#666666" />
            <path d={svgPaths.pe979500} fill="#666666" />
            <path d={svgPaths.p3090d700} fill="#666666" />
            <path d={svgPaths.p61b6100} fill="#666666" />
            <path d={svgPaths.p1c3ae880} fill="#666666" />
            <path d={svgPaths.p8f71e00} fill="#666666" />
            <path d={svgPaths.p17637560} fill="#666666" />
            <path d={svgPaths.pdfdc900} fill="#666666" />
            <path d={svgPaths.pd383fc0} fill="#666666" />
            <path d={svgPaths.p18b8e9f0} fill="#333333" />
            <path d={svgPaths.p1a920b00} fill="#333333" />
            <path d={svgPaths.pb22daf0} fill="#333333" />
            <path d={svgPaths.p10830b00} fill="#333333" />
            <path d={svgPaths.p36583680} fill="#333333" />
            <path d={svgPaths.p1e34ff00} fill="#333333" />
            <path d={svgPaths.p2478500} fill="#333333" />
            <path d={svgPaths.p20821180} fill="#333333" />
            <path d={svgPaths.p5d03700} fill="#333333" />
            <path d={svgPaths.p20813500} fill="#333333" />
            <path d={svgPaths.p8010500} fill="#333333" />
            <path d={svgPaths.p3d615380} fill="#333333" />
            <path d={svgPaths.p2dd58500} fill="#333333" />
            <path d={svgPaths.p1c9b7080} fill="#333333" />
            <path d={svgPaths.p19c74e80} fill="#333333" />
            <path d={svgPaths.p2d2f7f00} fill="#333333" />
            <path d={svgPaths.p7bbe100} fill="#333333" />
            <path d={svgPaths.p2ff90400} fill="#333333" />
            <path d={svgPaths.pce19c00} fill="#333333" />
            <path d={svgPaths.p9501e00} fill="#333333" />
            <path d={svgPaths.p8a34000} fill="#333333" />
            <path d={svgPaths.p1bbce800} fill="#333333" />
            <path d={svgPaths.pd474c70} fill="#333333" />
            <path d={svgPaths.p32dfe2b0} fill="#333333" />
            <path d={svgPaths.p281fe000} fill="#333333" />
            <path d={svgPaths.p825a80} fill="#333333" />
            <path d={svgPaths.p1b851f80} fill="#333333" />
            <path d={svgPaths.p3520e000} fill="#333333" />
            <path d={svgPaths.p384d4dc0} fill="#333333" />
            <path d={svgPaths.p23390a00} fill="#333333" />
            <path d={svgPaths.p2a8b5d70} fill="#333333" />
            <path d={svgPaths.p9a4aa80} fill="#333333" />
            <path d={svgPaths.p612de00} fill="#333333" />
            <path d={svgPaths.p340bd480} fill="#333333" />
            <path d={svgPaths.p244b3140} fill="#333333" />
            <path d={svgPaths.p24de25f0} fill="#333333" />
            <path d={svgPaths.pc3d0000} fill="#333333" />
            <path d={svgPaths.p1acec700} fill="#333333" />
            <path d={svgPaths.p27e7ed00} fill="#333333" />
            <path d={svgPaths.p12d3000} fill="#333333" />
            <path d={svgPaths.p1c19e600} fill="#333333" />
            <path d={svgPaths.p1a7a200} fill="#333333" />
            <path d={svgPaths.p2a48c9c0} fill="#333333" />
            <path d={svgPaths.p36395080} fill="#333333" />
            <path d={svgPaths.p1922ec80} fill="#333333" />
            <path d={svgPaths.p3ffe7580} fill="#333333" />
            <path d={svgPaths.p1b413800} fill="#333333" />
            <path d={svgPaths.p19859c00} fill="#770000" />
            <path d={svgPaths.p36df2f80} fill="#770000" />
            <path d={svgPaths.p30a17880} fill="#333333" />
            <path d={svgPaths.p8e6c780} fill="#333333" />
            <path d={svgPaths.pb62600} fill="#333333" />
            <path d={svgPaths.p35b08200} fill="#333333" />
            <path d={svgPaths.p16195900} fill="var(--fill-0, #AAAAAA)" />
            <path d={svgPaths.p36542780} fill="var(--fill-0, #AAAAAA)" />
            <path d={svgPaths.p615f900} fill="var(--fill-0, #AAAAAA)" />
            <path d={svgPaths.p2461d130} fill="var(--fill-0, #AAAAAA)" />
          </g>
        </svg>
      </div>
      <MdiLightHeart />
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[rgba(229,101,101,0.15)] content-stretch flex flex-col gap-[27px] h-[376px] items-center pb-[38px] pl-[32px] pr-[42px] pt-[63px] relative rounded-tl-[200px] rounded-tr-[200px] shrink-0 w-[305px]">
      <p className="font-['HLT_Bickham_Script_Pro_Regular:Regular',sans-serif] italic leading-[normal] relative shrink-0 text-[38.4px] text-black text-center whitespace-nowrap">Save the Date</p>
      <Group5 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-center leading-[normal] relative shrink-0 text-[#700] text-[14px] text-center whitespace-nowrap">
      <p className="decoration-solid font-['Quicksand:SemiBold',sans-serif] font-semibold relative shrink-0 underline">vào lúc 11:00 a.m</p>
      <p className="font-['Quicksand:SemiBold',sans-serif] font-semibold relative shrink-0">Chủ nhật, ngày 29 tháng 3 năm 2026</p>
      <p className="font-['Quicksand:Regular',sans-serif] font-normal relative shrink-0">tức ngày 11 tháng 2 âm lịch</p>
    </div>
  );
}

function Section3() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[33px] items-center justify-center left-[calc(50%-0.5px)] top-[2445px] w-[305px]" data-name="section 4">
      <Frame3 />
      <Frame2 />
    </div>
  );
}

function Group6() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <motion.div 
        className="col-1 h-[229px] ml-0 mt-0 relative row-1 w-[155px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle6} />
      </motion.div>
      <motion.div 
        className="col-1 h-[229px] ml-[161px] mt-0 relative row-1 w-[155px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle7} />
      </motion.div>
    </div>
  );
}

function Group7() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <motion.div 
        className="col-1 h-[229px] ml-0 mt-0 relative row-1 w-[155px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle8} />
      </motion.div>
      <motion.div 
        className="col-1 h-[229px] ml-[161px] mt-0 relative row-1 w-[155px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle9} />
      </motion.div>
    </div>
  );
}

function Group8() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <motion.div 
        className="col-1 h-[229px] ml-0 mt-0 relative row-1 w-[155px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle10} />
      </motion.div>
      <motion.div 
        className="col-1 h-[229px] ml-[161px] mt-0 relative row-1 w-[155px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle11} />
      </motion.div>
    </div>
  );
}

function Section4() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[10px] items-center leading-[0] left-1/2 top-[2998px] w-[316px]" data-name="section 5">
      <Group6 />
      <Group7 />
      <Group8 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute font-['Quicksand:Medium',sans-serif] font-medium h-[59.263px] leading-[normal] left-0 text-[#700] text-[20px] text-center top-0 tracking-[-2px] uppercase w-[324.76px]">
      <p className="-translate-x-1/2 absolute h-[29.631px] left-[162.38px] top-0 w-[324.76px]">TRUNG TÂM TIỆC CƯỚI HOÀNG GIA</p>
      <p className="-translate-x-1/2 absolute h-[29.631px] left-[162.38px] top-[29.63px] w-[183.715px]">SẢNH TIỆC - TẦNG 2</p>
    </div>
  );
}

function BasilLocationSolid({ className }: { className?: string }) {
  return (
    <div className={className || "absolute left-[139px] size-[24.89px] top-[73.3px]"} data-name="basil:location-solid">
      <div className="absolute inset-[19.05%_23.81%_33.33%_28.57%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.8526 11.8526">
          <circle cx="5.92628" cy="5.92628" fill="var(--fill-0, white)" id="Ellipse 1" r="5.92628" />
        </svg>
      </div>
      <div className="absolute inset-[28.12%_36.46%_44.79%_36.46%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.74114 6.74114">
          <path d={svgPaths.p22649a40} fill="var(--fill-0, #C81212)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[6.25%_15.6%_9.72%_15.6%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.123 20.9156">
          <path clipRule="evenodd" d={svgPaths.p29951d00} fill="var(--fill-0, #C81212)" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame6() {
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=382+Phan+Đăng+Lưu,+Kiến+An,+Hải+Phòng";
  
  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute h-[201.493px] left-[1.43px] top-[95.26px] w-[321.89px] cursor-pointer hover:opacity-90 transition-opacity"
      aria-label="Open location in Google Maps"
    >
      <motion.div 
        className="absolute inset-0"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="Map showing venue location" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame16} />
        <BasilLocationSolid />
      </motion.div>
    </a>
  );
}

function Frame4() {
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=382+Phan+Đăng+Lưu,+Kiến+An,+Hải+Phòng";
  
  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute bg-[#700] h-[50.966px] left-[1.32px] rounded-[30px] top-[332.76px] w-[322.127px] cursor-pointer hover:bg-[#990000] transition-colors block"
      aria-label="Open location in Google Maps"
    >
      <div className="-translate-x-1/2 absolute font-['Quicksand:Medium',sans-serif] font-medium h-[35.558px] leading-[0] left-[163.56px] text-[0px] text-[14px] text-center text-white top-[5.2px] tracking-[-0.7px] w-[263.127px]">
        <p className="font-['Quicksand:Light',sans-serif] font-light leading-[normal] mb-0">Trung tâm tiệc cưới hoàng gia</p>
        <p className="font-['Quicksand:SemiBold',sans-serif] font-semibold">
          <span className="leading-[normal]">382</span>
          <span className="leading-[normal] uppercase">{` phan đăng lưu, kiến an, hải phòng`}</span>
        </p>
      </div>
    </a>
  );
}

function Frame8() {
  return (
    <div className="h-[383.722px] relative shrink-0 w-full">
      <Frame5 />
      <Frame6 />
      <Frame4 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[36px] items-center justify-center relative shrink-0 w-full">
      <div className="h-[55px] relative shrink-0 w-[56px]" data-name="—Pngtree—double happiness_2591921 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPngtreeDoubleHappiness25919211} />
      </div>
      <div className="font-['Quicksand:Medium',sans-serif] font-medium h-[52px] leading-[normal] relative shrink-0 text-[16px] text-black text-center tracking-[-0.8px] w-[306px]">
        <p className="mb-0">Sự hiện diện của bạn</p>
        <p>là niềm vui của chúng tôi !</p>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[36px] items-center relative shrink-0 w-full">
      <Frame8 />
      <Frame10 />
    </div>
  );
}

function Section5() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[36px] items-center justify-center left-[calc(50%+0.5px)] top-[3775px] w-[325px]" data-name="section 6">
      <p className="font-['Playfair_Display_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#700] text-[14px] text-center uppercase whitespace-nowrap">CHÚNG TÔI MỜI BẠN CÙNG CHUNG VUI !</p>
      <Frame9 />
    </div>
  );
}

function Group11() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <motion.div 
        className="col-1 h-[216px] ml-0 mt-0 relative row-1 w-[150px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[136.62%] left-[-11.65%] max-w-none top-[-13.53%] w-[131.17%]" src={imgRectangle12} />
        </div>
      </motion.div>
      <div className="col-1 font-['Playfair_Display_SC:Regular',sans-serif] leading-[normal] ml-[183px] mt-[76px] not-italic relative row-1 text-[#700] text-[24px] text-center tracking-[-0.72px] uppercase whitespace-nowrap">
        <p className="mb-0">Một tay</p>
        <p>nắm chặt !</p>
      </div>
    </div>
  );
}

function Group10() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <motion.div 
        className="col-1 h-[215px] ml-[159px] mt-0 relative row-1 w-[150px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle13} />
      </motion.div>
      <div className="col-1 font-['Playfair_Display_SC:Regular',sans-serif] leading-[normal] ml-0 mt-[84px] not-italic relative row-1 text-[#700] text-[24px] text-center tracking-[-1.68px] uppercase whitespace-nowrap">
        <p className="mb-0">mãi mãi</p>
        <p>không rời !</p>
      </div>
    </div>
  );
}

function Group12() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <motion.div 
        className="col-1 h-[216px] ml-0 mt-0 relative row-1 w-[150px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle14} />
      </motion.div>
      <motion.div 
        className="col-1 h-[216px] ml-[157px] mt-0 relative row-1 w-[150px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle15} />
      </motion.div>
    </div>
  );
}

function Section6() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[6px] items-center justify-center leading-[0] left-[calc(50%+0.5px)] top-[4529px] w-[307px]" data-name="section 7">
      <Group11 />
      <Group10 />
      <Group12 />
    </div>
  );
}

function Group9() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <motion.div 
        className="col-1 h-[216px] ml-0 mt-0 relative row-1 w-[150px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle17} />
      </motion.div>
      <motion.div 
        className="col-1 h-[216px] ml-[157px] mt-0 relative row-1 w-[150px]"
        variants={imageAnimation}
        {...animationConfig}
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle18} />
      </motion.div>
    </div>
  );
}

function Section7() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[23px] items-center left-[calc(50%+0.5px)] top-[5230px] w-[307px]" data-name="section 8">
      <p className="font-['HLT_Bickham_Script_Pro_Regular:Regular',sans-serif] italic leading-[normal] min-w-full relative shrink-0 text-[#700] text-[51.2px] text-center w-[min-content]">Beside always !</p>
      <motion.div 
        className="h-[368px] relative shrink-0 w-full"
        variants={imageAnimation}
        {...animationConfig}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[124.31%] left-[0.33%] max-w-none top-[-12.07%] w-full" src={imgRectangle16} />
        </div>
      </motion.div>
      <Group9 />
      <div className="font-['Playfair_Display_SC:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#700] text-[18px] text-center tracking-[-0.9px] uppercase whitespace-nowrap">
        <p className="mb-0">hẹn gặp bạn trong bữa tiệc</p>
        <p>của chúng tôi !</p>
      </div>
    </div>
  );
}

function Group15() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <p className="col-1 ml-0 mt-0 relative row-1">Cô dâu Trà Mi</p>
      <p className="col-1 ml-0 mt-[19px] relative row-1">SĐT:...........................</p>
    </div>
  );
}

function Group16() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <p className="col-1 ml-0 mt-0 relative row-1">Chú rể Mạnh Hưởng</p>
      <p className="col-1 ml-0 mt-[19px] relative row-1">SĐT:...........................</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex font-['Quicksand:Medium',sans-serif] font-medium gap-[107px] items-center leading-[normal] relative shrink-0 text-[12px] text-black text-center whitespace-nowrap">
      <Group15 />
      <Group16 />
    </div>
  );
}

function Group18() {
  return (
    <div className="font-['Quicksand:Medium',sans-serif] font-medium grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[normal] place-items-start relative shrink-0 text-[10px] text-black text-center whitespace-nowrap">
      <p className="col-1 ml-0 mt-0 relative row-1">STK:</p>
      <p className="col-1 ml-[116px] mt-0 relative row-1">TÊN: VU THI TRA MI</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[14px] items-center ml-0 mt-0 relative row-1 w-[209px]">
      <p className="decoration-solid font-['Quicksand:Medium',sans-serif] font-medium leading-[normal] min-w-full relative shrink-0 text-[12px] text-black text-center underline uppercase w-[min-content]">NHÀ GÁI</p>
      <div className="bg-[#d9d9d9] h-[209px] shrink-0 w-full" />
      <Group18 />
    </div>
  );
}

function Group13() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Frame11 />
    </div>
  );
}

function Group19() {
  return (
    <div className="font-['Quicksand:Medium',sans-serif] font-medium grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[normal] place-items-start relative shrink-0 text-[10px] text-black text-center whitespace-nowrap">
      <p className="col-1 ml-0 mt-0 relative row-1">STK:</p>
      <p className="col-1 ml-[116px] mt-0 relative row-1">TÊN: MANH HUONG</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[14px] items-center ml-0 mt-0 relative row-1 w-[209px]">
      <p className="decoration-solid font-['Quicksand:Medium',sans-serif] font-medium leading-[normal] min-w-full relative shrink-0 text-[12px] text-black text-center underline uppercase w-[min-content]">NHÀ TRAI</p>
      <div className="bg-[#d9d9d9] h-[209px] shrink-0 w-full" />
      <Group19 />
    </div>
  );
}

function Group14() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Frame12 />
    </div>
  );
}

function Section8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-center left-[43px] right-[38px] top-[6159px]" data-name="section 9">
      <p className="decoration-solid font-['Quicksand:Medium',sans-serif] font-medium leading-[normal] min-w-full relative shrink-0 text-[12px] text-black text-center underline uppercase w-[min-content]">mọi thắc mắc vui lòng liên hệ</p>
      <Frame1 />
      <Group13 />
      <Group14 />
    </div>
  );
}

export default function FrameTng() {
  return (
    <div className="bg-white relative size-full" data-name="Frame tổng">
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section8 />
      <p className="-translate-x-1/2 absolute font-['HLT_Bickham_Script_Pro_Regular:Regular',sans-serif] italic leading-[normal] left-1/2 text-[#700] text-[40px] text-center top-[6884px] whitespace-nowrap">Thank you !</p>
    </div>
  );
}