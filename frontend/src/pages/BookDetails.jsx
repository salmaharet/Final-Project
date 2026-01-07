import { useParams } from "react-router-dom";
import { Star, User } from "lucide-react";
import { useState } from "react";

const BookDetails = () => {
  const { id } = useParams();
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(0);

  return (
    <div className="pt-28 max-w-6xl mx-auto px-6 pb-20">

      {/* TOP SECTION */}
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        
        {/* Book Cover */}
        <div className="flex justify-center">
          <div className="w-72 h-96 bg-neutralLight rounded-2xl shadow"></div>
        </div>

        {/* Book Info */}
        <div>
          <h1 className="text-4xl font-bold text-neutralDark">
            Book Title {id}
          </h1>

          <p className="text-gray-600 mt-2 text-lg">Author Name</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-4 text-yellow-500">
            <Star /> <Star /> <Star /> <Star /> 
            <Star className="text-gray-300" />
            <span className="text-gray-700 ml-2">4.0</span>
          </div>

          {/* Category */}
          <p className="mt-3 text-sm text-gray-500">Category: Fiction</p>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">
            <button className="px-5 py-3 bg-primary text-white rounded-xl shadow-md hover:bg-indigo transition">
              Add to List
            </button>

            <button className="px-5 py-3 border border-neutralDark text-neutralDark rounded-xl hover:bg-neutralDark hover:text-white transition">
              Mark as Reading
            </button>

            <button className="px-5 py-3 bg-rose text-white rounded-xl hover:bg-red-600 transition">
              Finished
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-8">
            <p className="font-medium mb-2">Reading Progress</p>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-primary h-4 rounded-full"
                style={{ width: "40%" }}
              ></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">40% completed</p>
          </div>
        </div>
      </div>

      {/* SUMMARY SECTION */}
      <div className="bg-white p-8 rounded-2xl shadow mb-16">
        <h2 className="text-2xl font-bold mb-4">Summary</h2>
        <p className="text-gray-600 leading-relaxed">
          This is a sample summary of the book. The BookVerse platform will later
          pull real descriptions using your backend or API. For now, this layout
          is structured to support long text beautifully.
        </p>
      </div>

      {/* REVIEWS SECTION */}
      <div className="bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-8">Reviews</h2>

        {/* ADD REVIEW FIELD */}
        <div className="mb-10">
          <p className="font-semibold mb-2">Leave a Review</p>

          {/* Star rating */}
          <div className="flex gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((num) => (
              <Star
                key={num}
                size={28}
                onClick={() => setRating(num)}
                className={`cursor-pointer ${
                  rating >= num ? "text-yellow-500" : "text-gray-300"
                }`}
              />
            ))}
          </div>

          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Write your thoughts about this book..."
            className="w-full p-4 border rounded-xl shadow-sm h-32 outline-none focus:ring-2 focus:ring-primary"
          ></textarea>

          <button className="mt-4 px-6 py-3 bg-primary text-white rounded-xl shadow-md hover:bg-indigo transition">
            Publish Review
          </button>
        </div>

        {/* EXISTING REVIEWS */}
        <div className="space-y-8">
          {[1, 2].map((rev) => (
            <div key={rev} className="flex gap-4 p-4 rounded-xl bg-neutralLight">
              
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                <User />
              </div>

              {/* Review content */}
              <div>
                <p className="font-semibold">User {rev}</p>

                <div className="flex items-center gap-1 text-yellow-500 my-1">
                  <Star size={16} />
                  <Star size={16} />
                  <Star size={16} />
                  <Star size={16} />
                  <Star size={16} className="text-gray-300" />
                </div>

                <p className="text-gray-600">
                  This book was very insightful and beautifully written.
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default BookDetails;
