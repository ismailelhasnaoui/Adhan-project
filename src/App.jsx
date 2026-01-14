import { useEffect, useState } from "react";
import Prayer from "./Component/Prayer";

function App() {
  const [PayerTime, setPayerTime] = useState({});
  const [PayerDate, setPayerDate] = useState("");
  const [City, setCity] = useState("Rabat");
  const cities = [
    { name: "الرباط", value: "Rabat" },
    { name: "الدار البيضاء", value: "Casablanca" },
    { name: "فاس", value: "Fez" },
    { name: "مراكش", value: "Marrakesh" },
    { name: "طنجة", value: "Tangier" },
    { name: "أكادير", value: "Agadir" },
    { name: "مكناس", value: "Meknes" },
    { name: "وجدة", value: "Oujda" },
    { name: "القنيطرة", value: "Kenitra" },
    { name: "تطوان", value: "Tetouan" },
    { name: "آسفي", value: "Safi" },
    { name: "الجديدة", value: "El Jadida" },
  ];
  let currentDate = new Date().toLocaleDateString("en-GB").replaceAll("/", "-");

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        const res = await fetch(
          `https://api.aladhan.com/v1/timingsByCity/${currentDate}?city=${City}&country=Morocco&method=13&timezonestring=Africa/Casablanca`
        );
        const data_prayer = await res.json();

        setPayerTime(data_prayer.data.timings);
        setPayerDate(data_prayer.data.date.gregorian.date);
        // console.log(data_prayer.data.date.gregorian.date);
      } catch (err) {
        console.log(err);
      }
    };
    fetchPrayerTimes();
  }, [City]);
  const formatTime = (time) => {
    if (!time) {
      return "00:00";
    }

    let [hours, minutes] = time.split(":").map(Number);

    const period = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    return `${hours}:${minutes < 10 ? "0" + minutes : minutes} ${period}`;
  };

  return (
    <>
      <section>
        <div className="container">
          <div className="top-container">
            <div className="city">
              <h3>المدينة</h3>
              <select name="" id="" onChange={(e) => setCity(e.target.value)}>
                {cities.map((city) => (
                  <option key={city.value} value={city.value}>
                    {city.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="date">
              <h3>التاريخ</h3>
              <h4>{PayerDate}</h4>
            </div>
          </div>

          <Prayer name="الفجر :" time={formatTime(PayerTime.Fajr)}></Prayer>
          <Prayer name="الظهر :" time={formatTime(PayerTime.Dhuhr)}></Prayer>
          <Prayer name="العصر :" time={formatTime(PayerTime.Asr)}></Prayer>
          <Prayer name="المغرب :" time={formatTime(PayerTime.Maghrib)}></Prayer>
          <Prayer name="العشاء :" time={formatTime(PayerTime.Isha)}></Prayer>
        </div>
      </section>
    </>
  );
}

export default App;
