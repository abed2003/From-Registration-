$("document").ready(function () {
  $(".container").append(
    `<h1>Registration</h1>
    <div class="row">
        <h3 class="titleSction">Personal Infromation </h3>
        <form>
            <div class="row">
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">Name:</label>
                        <input type="text" class="form-control" id="txtName" placeholder="Name">
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">Date of Birht:</label>
                        <input type="date" class="form-control" required id="txtDateOfBirth"
                            placeholder="Date of Birht">
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">Email:</label>
                        <input type="email" class="form-control" required id="txtEmail" placeholder="Email">
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">Moblile number :</label>
                        <input type="text" class="form-control" required id="txtMoblileNumber"
                            placeholder="Moblile Number">
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">Gender :</label>
                        <br>
                        <select name="" id="" class="form-control">
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">Occupation :</label>
                        <input type="text" class="form-control" required id="txtOccupation" placeholder="Occupation">
                    </div>
                </div>
            </div>
            <div class="row">
                <h3 class="titleSction">Personal Infromation </h3>
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">ID Type:</label>
                        <select class="form-control">
                            <option value="">ID</option>
                            <option value="">Passport</option>
                        </select>
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">ID Number:</label>
                        <input type="text" class="form-control" required id="txtIDNumber" placeholder="ID Number">
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">Issue Authority:</label>
                        <input type="text" class="form-control" required id="txtIssueAuthority"
                            placeholder="Issue Authority">
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">Issue Date :</label>
                        <input type="date" class="form-control" required id="txtIssueDate" placeholder="Issue Date">
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">Issue State :</label>
                        <input type="text" class="form-control" required id="txtIssueState" placeholder="Issue State">
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="form-group">
                        <label for="usr">Expiry Date :</label>
                        <input type="date" class="form-control" required id="txtExpiryDate" placeholder="Expiry Date">
                    </div>
                </div>
                <div class="row">
                    <div class="col-lg-4 col-lg-offset-4">
                        <button id="btnSubmint" class="form-control">Submint</button>
                    </div>
                </div>
            </div>
        </form>
    </div>`
    );

    $(".titleSction").css({
        color: "gray",
    });
    $("#btnSubmint").css({
    "background-color": "blue",
    "color": "white",
    "font-weight": "600",
    });
    $("#txtName").blur(function () {
    $("#errorMsgName").remove();
    let getInt = parseInt($(this).val());
    if ($(this).val() === "" || !isNaN(getInt)) {
      // alert(`enter only worlds `);
        $(this).val("");
        $(this).after(`<label id="errorMsgName" style="color :red">Enter couurect data </label>`);
    } else {
        $("#errorMsgName").hide();
    }
    console.log(getInt);
    });
    $("#txtMoblileNumber").blur(function(){
        $("#errorMsgPhoneNumber").hide();
        let MobileNumberVal = $(this).val();
        if ($(this).val() === "" || isNaN(MobileNumberVal) || $("#txtMoblileNumber").val().length !== 10)
        {
        $(this).val(""); 
        $(this).after(`<label id="errorMsgPhoneNumber" style="color :red">Enter 10 number and enter currect data </label>`);
        }
        else { 
            $("#errorMsgPhoneNumber").hide();
        }
    });
    $("#txtIDNumber").blur(function(){
        $("#errorMsgIDNumber").remove();
        if ($(this).val() === "" || $(this).val().length !== 9 || isNaN($(this.val()))){
            $(this).val(""); 
            $(this).after(`<label id="errorMsgIDNumber" >Enter 9 number and enter currect data </label>`);
            $("#errorMsgIDNumber").css({
                "color" : "red"
            })
        } 
    })
});
$(".errorMsg").css({
    "color":"red"
})
