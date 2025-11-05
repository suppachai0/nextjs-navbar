export default function Contact() {
  return (
    <main className="container py-5">
      <div className="row">
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h1 className="h3 card-title">ติดต่อเรา</h1>
              <p className="card-text text-muted">คุณสามารถติดต่อเราได้ผ่านช่องทางต่างๆ ด้านล่างนี้</p>
              <ul className="list-unstyled mt-3">
                <li><strong>อีเมล:</strong> example@email.com</li>
                <li><strong>โทรศัพท์:</strong> 02-xxx-xxxx</li>
                <li><strong>ที่อยู่:</strong> กรุงเทพมหานคร ประเทศไทย</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}