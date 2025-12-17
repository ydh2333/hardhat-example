
const hre = require("hardhat");  // Hardhat Runtime Environment
const { expect } = require("chai");

describe("MyToken test", async () => {

    const { ethers } = hre;  // js 的结构语法  学习课件

    const initialSupply = 1000;  // 常量，类似于constant

    let MyTokenContract;
    let account1, account2;

    // async 和 await
    // 多线程、异步
    beforeEach(async () => {

        // const accounts = await ethers.getSigners();
        // account1 = accounts[0];
        // account2 = accounts[1];
        // 使用语法糖
        [account1, account2] = await ethers.getSigners();
        console.log("account1============", account1.address);

        const MyToken = await ethers.getContractFactory("MyToken");  // 获取合约
        MyTokenContract = await MyToken.deploy(initialSupply);
        // 使用其他账号部署，默认使用第一个账号
        // MyTokenContract2 = await MyToken.connect(account2).deploy(initialSupply);
        MyTokenContract.waitForDeployment();

        const contractAddress = await MyTokenContract.getAddress();

        console.log("合约地址", contractAddress);
        expect(contractAddress).to.length.greaterThan(0);

    })

    it("验证合约的name、sumbol、decimals", async () => {
        
        const name = await MyTokenContract.name();
        const symbol = await MyTokenContract.symbol();
        const decimals = await MyTokenContract.decimals();

        expect(name).to.equal("MyToken");
        expect(symbol).to.equal("MTK");
        expect(decimals).to.equal(18);
    })
    

    it("部署账户是否到账", async()=>{

        const balance = await MyTokenContract.balanceOf(account1.address);
        expect(balance).to.equal(initialSupply);

    })

    it("测试转账", async () => {


        // 转一半金额到账户2
        const resp =  await MyTokenContract.transfer(account2.address, initialSupply / 2);
        console.log("转账结果", resp);

        const balance2 = await MyTokenContract.balanceOf(account2.address);
        expect(balance2).to.equal(initialSupply / 2);

    })

    it("test3", async () => {
        console.log("test3");
    })
});