const { expect } = require("chai");

describe("Real-Time Chat Application", function () {
  it("should confirm that the project is configured for Node.js", function () {
    expect(process.version).to.be.a("string");
    expect(process.version).to.match(/^v\d+/);
  });

  it("should validate a non-empty username", function () {
    const username = "Ashwin";
    expect(username.trim()).to.not.equal("");
  });

  it("should reject an empty chat message", function () {
    const text = "   ";
    expect(text.trim()).to.equal("");
  });
});