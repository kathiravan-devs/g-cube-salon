
import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";

import { bookingApi } from "../../../services/bookingApi";
import { BookingStats } from "./BookingStats";
import { BookingFilters } from "./BookingFilters";
import { BookingsTable } from "./BookingsTable";
import { BookingDetails } from "./BookingDetails";

import "./BookingsPage.css";

const PAGE_SIZE = 3;

function calculateStats(bookings) {
  return {
    total: bookings.length,
    pending: bookings.filter(
      (booking) => booking.status === "PENDING"
    ).length,
    confirmed: bookings.filter(
      (booking) => booking.status === "CONFIRMED"
    ).length,
    completed: bookings.filter(
      (booking) => booking.status === "COMPLETED"
    ).length,
  };
}

export function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [currentPage, setCurrentPage] = useState(1);

  const fetchBookings = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      setError("");

      const response = await bookingApi.getAllBookings();

      setBookings(response.data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load bookings. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadBookings() {
      try {
        const response = await bookingApi.getAllBookings();

        if (isMounted) {
          setBookings(response.data);
        }
      } catch (error) {
        if (isMounted) {
          setError(
            error.response?.data?.message ||
            "Unable to load bookings. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadBookings();

    return () => {
      isMounted = false;
    };
  }, []);

  const stats = useMemo(
    () => calculateStats(bookings),
    [bookings]
  );

  const filteredBookings = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesSearch =
        !normalizedSearch ||
        booking.customerName?.toLowerCase().includes(normalizedSearch) ||
        booking.customerPhone?.includes(normalizedSearch) ||
        String(booking.id).includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "ALL" ||
        booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, searchTerm, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBookings.length / PAGE_SIZE)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedBookings = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * PAGE_SIZE;

    return filteredBookings.slice(
      startIndex,
      startIndex + PAGE_SIZE
    );
  }, [filteredBookings, safeCurrentPage]);

  return (
    <section className="bookings-page">
      <div className="bookings-page__header">
        <div>
          <h1>Bookings</h1>
          <p>
            Manage customer appointments and booking requests.
          </p>
        </div>

        <button
          type="button"
          className="bookings-page__refresh"
          onClick={() => fetchBookings(true)}
          disabled={loading || refreshing}
        >
          <RefreshCw
            size={16}
            className={
              refreshing
                ? "bookings-page__refresh-icon--spinning"
                : ""
            }
          />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <BookingStats stats={stats} />

      <BookingFilters
        searchTerm={searchTerm}
        onSearchChange={(value) => {
          setSearchTerm(value);
          setCurrentPage(1);
        }}
        statusFilter={statusFilter}
        onStatusChange={(value) => {
          setStatusFilter(value);
          setCurrentPage(1);
        }}
      />

      {loading && bookings.length === 0 ? (
        <p className="bookings-page__message">
          Loading bookings...
        </p>
      ) : error && bookings.length === 0 ? (
        <div className="bookings-page__error">
          <p className="bookings-page__message">{error}</p>

          <button
            type="button"
            className="bookings-page__retry"
            onClick={() => fetchBookings()}
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          {error && (
            <p className="bookings-page__message bookings-page__message--error">
              {error}
            </p>
          )}

          <BookingsTable
            bookings={paginatedBookings}
            onView={setSelectedBooking}
          />
          {filteredBookings.length > 0 && (
            <div className="bookings-pagination">
              <span>
                Showing {(safeCurrentPage - 1) * PAGE_SIZE + 1}–
                {Math.min(safeCurrentPage * PAGE_SIZE, filteredBookings.length)}
                {" "}of {filteredBookings.length} bookings
              </span>

              <div className="bookings-pagination__actions">
                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => page - 1)}
                  disabled={safeCurrentPage === 1}
                >
                  Previous
                </button>

                <span>
                  Page {safeCurrentPage} of {totalPages}
                </span>

                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => page + 1)}
                  disabled={safeCurrentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          )}
          {selectedBooking && (
            <BookingDetails
              booking={selectedBooking}
              onClose={() => setSelectedBooking(null)}
              onUpdated={async () => {
                await fetchBookings(true);
                setSelectedBooking(null);
              }}
            />
          )}
        </>
      )}
    </section>
  );
}
