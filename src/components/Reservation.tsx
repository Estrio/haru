import { useState } from "react";
import type { FormEvent } from "react";

type Request = {
  name: string;
  date: string;
  time: string;
  guests: string;
};

const times = ["11:00 AM", "12:30 PM", "2:00 PM", "5:00 PM", "6:30 PM", "8:00 PM"];

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-PH", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function Reservation() {
  const [request, setRequest] = useState<Request | null>(null);
  const today = new Date().toISOString().split("T")[0];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setRequest({
      name: String(data.get("guestName") ?? "").trim(),
      date: String(data.get("reservationDate") ?? ""),
      time: String(data.get("reservationTime") ?? ""),
      guests: String(data.get("guestCount") ?? ""),
    });
  }

  return (
    <section className="reservation-section" id="reservation">
      <p className="eyebrow">YOUR TABLE AWAITS</p>
      <h2>Reserve a table.</h2>
      <p className="reservation-description">
        Join us for a thoughtful meal, made with care.
      </p>

      {request ? (
        <div className="reservation-success" role="status">
          <p className="eyebrow">REQUEST RECEIVED</p>
          <h3>Thank you, {request.name.split(" ")[0] || "friend"}.</h3>
          <p>
            Table for {request.guests} on {formatDate(request.date)} at{" "}
            {request.time}.
          </p>
          <p className="demo-note">
            This is a demo form, so nothing was sent to the restaurant and no
            table is booked yet.
          </p>
          <button
            type="button"
            className="secondary-button"
            onClick={() => setRequest(null)}
          >
            Make another request
          </button>
        </div>
      ) : (
        <form className="reservation-form" onSubmit={handleSubmit}>
          <div className="reservation-field">
            <label htmlFor="guestName">Full name</label>
            <input
              id="guestName"
              name="guestName"
              type="text"
              placeholder="Your name"
              autoComplete="name"
              required
            />
          </div>

          <div className="reservation-field">
            <label htmlFor="guestEmail">Email address</label>
            <input
              id="guestEmail"
              name="guestEmail"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>

          <div className="reservation-field">
            <label htmlFor="reservationDate">Date</label>
            <input
              id="reservationDate"
              name="reservationDate"
              type="date"
              min={today}
              required
            />
          </div>

          <div className="reservation-field">
            <label htmlFor="reservationTime">Time</label>
            <select id="reservationTime" name="reservationTime" defaultValue="6:30 PM">
              {times.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>

          <div className="reservation-field reservation-field-wide">
            <label htmlFor="guestCount">Guests</label>
            <select id="guestCount" name="guestCount" defaultValue="2">
              {[1, 2, 3, 4, 5, 6].map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="reservation-button">
            Request a reservation ↗
          </button>
          <p className="form-note">
            Demo form: requests are not sent or confirmed.
          </p>
        </form>
      )}
    </section>
  );
}

export default Reservation;
