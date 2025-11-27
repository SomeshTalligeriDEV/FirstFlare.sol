async function main() {
  const Contract = await ethers.getContractFactory("FirstFlare");
  const contract = await Contract.deploy("Hello Flare!");

  await contract.waitForDeployment();

  console.log("🎉 Contract deployed at:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
