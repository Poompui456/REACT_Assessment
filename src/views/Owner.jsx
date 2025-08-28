const Owner = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 flex justify-center items-start py-20">
      <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-4">
          29 Siriporn (ปุ้มปุ้ย) - JSD10
        </h1>

        <img
          src="/images/ปุ้ย.jpg"
          className="w-40 h-40 rounded-full object-cover mx-auto mb-4 shadow-lg"
          alt="ปุ้ย"
        />

        <p className="text-gray-700 leading-relaxed">
          อดีต Cabin Crew ที่ผันตัวมาดูแลลูกชายด้วยตนเอง พร้อมเริ่มต้นใหม่ในสาย
          Tech ด้วยความมุ่งมั่นและเชิ่อในการเรียนรู้และการพัฒนาตนเอง
          <br />
          ปัจจุบันกำลังเรียน Junior Software Developer รุ่นที่ 10 กับ Generation
          Thailand
        </p>
      </div>
    </div>
  );
};

export default Owner;
