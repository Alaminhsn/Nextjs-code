import { serverAction } from "./server.action";

const Page = () => {
  return (

    <div className="flex items-center justify-center w-1/3  h-2/4 bg-amber-200">
      <div>
        <h1 className="text-xl font-bold mb-4">Information</h1>

        <form action={serverAction} className="space-y-3">
          <div>
            <label>Name</label><br />
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="border p-1"
            />
          </div>

          <div>
            <label>Address</label><br />
            <input
              type="text"
              name="address"
              placeholder="Address"
              className="border p-1"
            />
          </div>

          <div>
            <label>Email</label><br />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="border p-1"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-1"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
    
  );
};

export default Page;
