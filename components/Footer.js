export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white p-8 mt-10">
      <div className="grid grid-cols-4 gap-6">

        <div>
          <h3 className="font-bold">Connect</h3>
          <p>Pune, Maharashtra, India</p>
        </div>

        <div>
          <h3 className="font-bold">Company</h3>
          <p>About Us</p>
          <p>Careers</p>
          <p>Contact</p>
        </div>

        <div>
          <h3 className="font-bold">Services</h3>
          <p>Motor Design</p>
          <p>Motor Controller</p>
        </div>

        <div>
          <h3 className="font-bold">Products</h3>
          <p>Wheel Traction</p>
          <p>EV Controller</p>
          <p>SRM Fan</p>
        </div>

      </div>

      <p className="text-center mt-6">
        © All Rights Reserved. AproposDrive Technologies Pvt. Ltd.
      </p>
    </footer>
  );
}