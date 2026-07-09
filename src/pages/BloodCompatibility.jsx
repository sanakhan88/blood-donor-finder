import PageTransition from "../components/PageTransition";

function BloodCompatibility() {

  const bloodData = [
    {
      group: "O-",
      donate: "Everyone",
      receive: "O-",
    },
    {
      group: "O+",
      donate: "O+, A+, B+, AB+",
      receive: "O+, O-",
    },
    {
      group: "A-",
      donate: "A-, A+, AB-, AB+",
      receive: "A-, O-",
    },
    {
      group: "A+",
      donate: "A+, AB+",
      receive: "A+, A-, O+, O-",
    },
    {
      group: "B-",
      donate: "B-, B+, AB-, AB+",
      receive: "B-, O-",
    },
    {
      group: "B+",
      donate: "B+, AB+",
      receive: "B+, B-, O+, O-",
    },
    {
      group: "AB-",
      donate: "AB-, AB+",
      receive: "AB-, A-, B-, O-",
    },
    {
      group: "AB+",
      donate: "AB+",
      receive: "Everyone",
    },
  ];

  return (
    <PageTransition>
    <section className="compatibility">

      <div className="container">

        <h2 className="section-title">
          Blood Compatibility Chart
        </h2>

        <p className="section-subtitle">
          Check which blood groups can donate and receive blood safely.
        </p>

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>Blood Group</th>
                <th>Can Donate To</th>
                <th>Can Receive From</th>
              </tr>

            </thead>

            <tbody>

              {bloodData.map((item, index) => (

                <tr key={index}>

                  <td className="blood-group">
                    {item.group}
                  </td>

                  <td>{item.donate}</td>

                  <td>{item.receive}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
      

    </section>
    </PageTransition>
  );
}

export default BloodCompatibility;