import {useEffect, useState} from 'react';

const formatDate = (date) => new Intl.DateTimeFormat('vi-VN', {
  weekday: 'long',
  day: '2-digit',
  month: '2-digit',
  timeZone: 'UTC',
}).format(new Date(`${date}T00:00:00Z`));

export default function MyBookings({onBookRoom}) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmingId, setConfirmingId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/bookings?owner=Nam')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách lịch');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setBookings(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const cancelBooking = async (id) => {
    setError('');
    setCancellingId(id);
    try {
      const response = await fetch(`/api/bookings/${id}/cancel`, {method: 'PATCH'});
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'Không thể hủy lịch');
      }
      setBookings((prev) => prev.filter((item) => item.id !== id));
      setConfirmingId(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return <p className="status-text">Đang tải lịch đặt phòng...</p>;
  }

  return (
    <section className="my-bookings">
      {error && <p className="error-text">{error}</p>}
      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>Bạn chưa có lịch đặt phòng nào.</p>
          <button type="button" className="btn-primary" onClick={onBookRoom}>Đặt phòng</button>
        </div>
      ) : (
        <div className="booking-list" aria-label="Danh sách lịch đặt phòng">
          {bookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-card-main">
                <div>
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-room">{booking.roomName}</p>
                  <p className="booking-time">
                    {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                </div>
                <div className="booking-actions">
                  {confirmingId === booking.id ? (
                    <>
                      <button
                        type="button"
                        className="btn-cancel"
                        disabled={cancellingId !== null}
                        onClick={() => cancelBooking(booking.id)}
                      >
                        {cancellingId === booking.id ? 'Đang hủy...' : 'Chắc chắn hủy'}
                      </button>
                      <button
                        type="button"
                        className="btn-secondary"
                        disabled={cancellingId !== null}
                        onClick={() => setConfirmingId(null)}
                      >
                        Giữ lịch
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="btn-cancel"
                      disabled={cancellingId !== null}
                      onClick={() => setConfirmingId(booking.id)}
                    >
                      Hủy
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
