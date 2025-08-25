import React, { Component } from 'react';
import { Button, FormControl, FormFile, FormGroup, Spinner } from 'react-bootstrap';
import LandContract from "./artifacts/Land.json";
import getWeb3 from "./getWeb3";
import ipfs from './ipfs';
import logo from "./assets/img/logopk.png"
import axios from 'axios'



//import Navigation from './Navigation'

class RegisterBuyer extends Component {
    constructor(props) {
        super(props)

        this.state = {
            LandInstance: undefined,
            account: null,
            web3: null,
            name: '',
            age: '',
            city: '',
            email: '',
            aadharNumber: '',
            panNumber: '',
            isVerified: false,
            buffer2: null,
            document: '',
            file:null
        }
        this.captureDoc = this.captureDoc.bind(this);
        this.addDoc = this.addDoc.bind(this);
    }

    componentDidMount = async () => {
        //For refreshing page only once
        if (!window.location.hash) {
            window.location = window.location + '#loaded';
            window.location.reload();
        }

        try {
            //Get network provider and web3 instance
            const web3 = await getWeb3();

            const accounts = await web3.eth.getAccounts();

            const networkId = await web3.eth.net.getId();
            const deployedNetwork = LandContract.networks[networkId];
            const instance = new web3.eth.Contract(
                LandContract.abi,
                deployedNetwork && deployedNetwork.address,
            );

            this.setState({ LandInstance: instance, web3: web3, account: accounts[0] });


        } catch (error) {
            // Catch any errors for any of the above operations.
            alert(
                `Failed to load web3, accounts, or contract. Check console for details.`,
            );
            console.error(error);
        }
    };
    addDoc = async () => {
        console.log("Adddoc func called...");
        return new Promise((resolve, reject) => {
            ipfs.add(this.state.buffer2, (error, result) => {
                if (error) {
                    console.log("yha bhi error hai");
                    //alert(error);
                    console.log(error);
                    return;
                }
                this.setState({ document: result[0].hash }, () => {
                    console.log('document:', this.state.document);
                    resolve(result[0].hash);
                });
            });
        });
    }


    RegisterBuyer = async () => {
        console.log("Button clicked..");
        try {
           // const docHash = await this.addDoc();
           let docHash="timepass";
            try{
                const formData = new FormData();
                formData.append('file',this.state.file)
                console.log(this.state.file)

                console.log("everything is good till now");
                console.log(process.env.REACT_APP_INFURA_PROJECT_ID);
                const ipfsResponse = await axios({
                    method : 'post',
                    url:'https://api.pinata.cloud/pinning/pinFileToIPFS',
                    data:formData,
                    headers:{
                     
                       pinata_api_key:process.env.REACT_APP_INFURA_PROJECT_ID,
                       pinata_secret_api_key:process.env.REACT_APP_INFURA_PROJECT_SECRET,
                       'Content-Type':`multipart/form-data; boundary=${formData._boundary}`
                    }
                })
                console.log(ipfsResponse)
                if(ipfsResponse.status != 200){
                    console.error("IPFS upload failed : ",ipfsResponse.statusText);
                    throw new Error('Failed to upload file to IPFS');
                }
              
                docHash = ipfsResponse.data.IpfsHash;
                console.log(docHash);
                
                console.log("ipfs Hash : ",docHash);
            }
            catch(error){
               console.log("Error in uploading fiel to pinata");
            }
            console.log("Doc added..");
            // Now proceed with validation and contract call
            // Use docHash or this.state.document as needed
            this.state.document = docHash;
            var pattern = new RegExp(/^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i);

            if (this.state.name == '' || this.state.age == '' || this.state.city == '' || this.state.aadharNumber == '' || this.state.panNumber == '') {
                alert("All the fields are compulsory!");
            } else if (!Number(this.state.aadharNumber) || this.state.aadharNumber.length != 12) {
                alert("Aadhar Number should be 12 digits long!");
            } else if (this.state.panNumber.length != 10) {
                alert("Pan Number should be a 10 digit unique number!");
            } else if (!Number(this.state.age) || this.state.age < 18) {
                console.log("Age give ", this.state.age);
                console.log("Age validated ", !Number(this.state.age));
                alert("Your age must be a number");
            } else if (this.state.email == '' || !pattern.test(this.state.email)) {
                alert('Please enter a valid email address\n');
            }
            else {
                console.log("Khare ne bola...");
                await this.state.LandInstance.methods.registerBuyer(
                    this.state.name,
                    this.state.age,
                    this.state.city,
                    this.state.aadharNumber,
                    this.state.panNumber,
                    this.state.document,
                    this.state.email,
                )

                    .send({
                        from: this.state.account,
                        gas: 2100000
                    }).then(response => {
                        this.props.history.push("/admin/dashboard");
                    });
                    console.log("Khare ne phir bola...");
                //Reload
                window.location.reload(false);
            }
        } catch (error) {
            console.log("ipfs error hai");
            console.log(error);

        }

    }

    updateName = event => (
        this.setState({ name: event.target.value })
    )
    updateAge = event => (
        this.setState({ age: event.target.value })
    )
    updateCity = event => (
        this.setState({ city: event.target.value })
    )
    updateEmail = event => (
        this.setState({ email: event.target.value })
    )
    updateAadhar = event => (
        this.setState({ aadharNumber: event.target.value })
    )
    updatePan = event => (
        this.setState({ panNumber: event.target.value })
    )
    captureDoc(event) {
        event.preventDefault()
        const file2 = event.target.files[0]
       console.log(file2)
        this.setState({ file: file2 }, () => {
            // This runs AFTER state is updated
            console.log("File in state:", this.state.file);
        });
        // const reader2 = new window.FileReader()
        // reader2.readAsArrayBuffer(file2)
        // reader2.onloadend = () => {
        //     this.setState({ buffer2: Buffer(reader2.result) })
        //     console.log('buffer2', this.state.buffer2)
        // }
        console.log('caoture doc...')
    }


    render() {
        if (!this.state.web3) {
            return (
                <div className="bodyC">

                    <div className="img-wrapper">
                        <img src={logo} className="logo" />

                    </div>
                    <div className="auth-wrapper">
                        <div className="auth-inner">
                            <div>
                                <div>
                                    <h1>
                                        <Spinner animation="border" variant="warning" />
                                    </h1>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="bodyC">
                <div className="img-wrapper">
                    <img src={logo} className="logo" />

                </div>
                <div className="auth-wrapper">
                    <div className="auth-inner">
                        <div className="App">

                            <div>
                                <div>
                                    <h1 style={{ color: "black" }}>
                                        Buyer Registration
                                    </h1>
                                </div>
                            </div>



                            <div className="form">
                                <FormGroup>
                                    <div className="form-label">
                                        Enter Name --
                                    </div>
                                    <div className="form-input">
                                        <FormControl
                                            input='text'
                                            value={this.state.name}
                                            onChange={this.updateName}
                                        />
                                    </div>
                                </FormGroup>

                                <FormGroup>
                                    <div className="form-label">
                                        Enter Age --
                                    </div>
                                    <div className="form-input">
                                        <FormControl
                                            input='text'
                                            value={this.state.age}
                                            onChange={this.updateAge}
                                        />
                                    </div>
                                </FormGroup>

                                <FormGroup>
                                    <div className="form-label">
                                        Enter City --
                                    </div>
                                    <div className="form-input">
                                        <FormControl
                                            input='text'
                                            value={this.state.city}
                                            onChange={this.updateCity}
                                        />
                                    </div>
                                </FormGroup>

                                <FormGroup>
                                    <div className="form-label">
                                        Enter Email Address --
                                    </div>
                                    <div className="form-input">
                                        <FormControl
                                            input='text'
                                            value={this.state.email}
                                            onChange={this.updateEmail}
                                        />
                                    </div>
                                </FormGroup>

                                <FormGroup>
                                    <div className="form-label">
                                        Enter Aadhar No --
                                    </div>
                                    <div className="form-input">
                                        <FormControl
                                            input='text'
                                            value={this.state.aadharNumber}
                                            onChange={this.updateAadhar}
                                        />
                                    </div>
                                </FormGroup>

                                <FormGroup>
                                    <div className="form-label">
                                        Enter Pan no --
                                    </div>
                                    <div className="form-input">
                                        <FormControl
                                            input='text'
                                            value={this.state.panNumber}
                                            onChange={this.updatePan}
                                        />
                                    </div>
                                </FormGroup>

                                <FormGroup>
                                    <label>Add your Aadhar Card (PDF Format)</label>
                                    <FormFile
                                        id="File2"
                                        onChange={this.captureDoc}
                                    />
                                </FormGroup>

                                <Button onClick={this.RegisterBuyer} className="button-vote">
                                    Register as Buyer
                                </Button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        );

    }
}

export default RegisterBuyer;
