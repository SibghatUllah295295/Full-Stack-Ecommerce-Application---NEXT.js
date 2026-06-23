import React from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

type PaginationProps = {
    totalPages: number;
    currentPage: number;
    totalResults: number;
};

export default function PaginationPage({
    pagination,
    setPage,
    page,
}: {
    pagination: PaginationProps;
    setPage: (page: number) => void;
    page: number;
}) {
    const maxVisiblePages = 5; // Maximum number of page buttons to show at once
    const halfMaxVisible = Math.floor(maxVisiblePages / 2);

    // Calculate the range of pages to display
    let startPage = Math.max(1, page - halfMaxVisible);
    let endPage = Math.min(pagination.totalPages, page + halfMaxVisible);

    // Adjust if we're at the start or end
    if (page <= halfMaxVisible) {
        endPage = Math.min(maxVisiblePages, pagination.totalPages);
    }
    if (page > pagination.totalPages - halfMaxVisible) {
        startPage = Math.max(1, pagination.totalPages - maxVisiblePages + 1);
    }

    const pageNumbers = [];
    for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
    }

    return (
        <div className="flex justify-center items-center w-full my-10 gap-1">
            <button
                className={`flex items-center justify-center w-8 h-8 rounded-md mx-1 ${page === 1
                        ? "bg-gray-300 cursor-not-allowed"
                        : "bg-blue-500 hover:bg-blue-600 active:bg-blue-700 cursor-pointer"
                    } text-white`}
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
            >
                <IoIosArrowBack size={16} />
            </button>

            {/* Show first page and ellipsis if needed */}
            {startPage > 1 && (
                <>
                    <button
                        className={`flex items-center justify-center w-8 h-8 rounded-md mx-1 ${1 === page
                                ? "bg-blue-700 text-white"
                                : "bg-blue-500 hover:bg-blue-600 text-white"
                            }`}
                        onClick={() => setPage(1)}
                    >
                        1
                    </button>
                    {startPage > 2 && (
                        <span className="flex items-center justify-center w-8 h-8 mx-1">
                            ...
                        </span>
                    )}
                </>
            )}

            {/* Page numbers */}
            {pageNumbers.map((pageNumber) => (
                <button
                    key={pageNumber}
                    className={`flex items-center justify-center w-8 h-8 rounded-md mx-1 ${pageNumber === page
                            ? "bg-blue-700 text-white"
                            : "bg-blue-500 hover:bg-blue-600 text-white"
                        }`}
                    onClick={() => setPage(pageNumber)}
                >
                    {pageNumber}
                </button>
            ))}

            {/* Show last page and ellipsis if needed */}
            {endPage < pagination.totalPages && (
                <>
                    {endPage < pagination.totalPages - 1 && (
                        <span className="flex items-center justify-center w-8 h-8 mx-1">
                            ...
                        </span>
                    )}
                    <button
                        className={`flex items-center justify-center w-8 h-8 rounded-md mx-1 ${pagination.totalPages === page
                                ? "bg-blue-700 text-white"
                                : "bg-blue-500 hover:bg-blue-600 text-white"
                            }`}
                        onClick={() => setPage(pagination.totalPages)}
                    >
                        {pagination.totalPages}
                    </button>
                </>
            )}

            <button
                className={`flex items-center justify-center w-8 h-8 rounded-md mx-1 ${page === pagination.totalPages || pagination.totalPages === 0
                        ? "bg-gray-300 cursor-not-allowed"
                        : "bg-blue-500 hover:bg-blue-600 active:bg-blue-700 cursor-pointer"
                    } text-white`}
                onClick={() => setPage(page + 1)}
                disabled={page === pagination.totalPages || pagination.totalPages === 0}
            >
                <IoIosArrowForward size={16} />
            </button>
        </div>
    );
}