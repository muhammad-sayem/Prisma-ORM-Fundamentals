import { prisma } from "./lib/prisma";

async function run() {
  // <--------------- Create User --------------->  //

  // const createUser = await prisma.user.create({
  //   data: {
  //     name: "Zunaid Ali",
  //     email: "zunaid@gmail.com"
  //   }
  // });
  // console.log("User created", createUser);

  // <--------------- Create Post ---------------> //
  // const createPost = await prisma.posts.create({
  //   data: {
  //     title: "Post 2",
  //     content: "This is post test....",
  //     authorId: 3
  //   }
  // });

  // <---------------  Create Profile ---------------> //
  // const createProfile = await prisma.profile.create({
  //   data:{
  //     bio: "I am a student of BUBT",
  //     dateOfBirth: new Date('2003-09-24'),
  //     ownerId: 3
  //   }
  // });

  // <--------------- Get all users ---------------> //
  // const getAllUsers = await prisma.user.findMany({
  //   include: {
  //     posts: true,
  //     profile: true
  //   }
  // });
  // console.dir(getAllUsers, { depth: Infinity });

  // <--------------- Get Single User ---------------> //
  // const getSingleUser = await prisma.user.findUnique({
  //   where: {
  //     id: 2
  //   },
  //   include: {
  //     posts: true,
  //     profile: true
  //   }
  // });

  // console.log("Single User", getSingleUser);

  // <--------------- Update User ---------------> //
  // const updateUser = await prisma.user.update({
  //   where: {
  //     email: "asif@gmail.com"
  //   },
  //   data: {
  //     name: "Asif Abdullah Ibn Saiful"
  //   }
  // });
  // console.log("User updated", updateUser);

  // const updateUser2 = await prisma.user.update({
  //   where: {
  //     id: 1
  //   },
  //   data: {
  //     name: "Muahmmad Shahrul Islam Sayem"
  //   }
  // });
  // console.log("User updated", updateUser2);

  // const updateProfile = await prisma.profile.update({
  //   where: {
  //     id: 3
  //   },
  //   data: {
  //     bio: "This bio is updated for testing purpose"
  //   },
  //   select: {
  //     id: true,
  //     bio: true,
  //     owner: {
  //       select: {
  //         name: true,
  //         email: true
  //       }
  //     }
  //   }
  // });
  // console.log("Profile updated", updateProfile);

  // <--------------- Delete an user (If the user is connected to any other table then not possible to delete the user) --------------->//

  // const deleteUser = await prisma.user.delete({
  //   where: {
  //     id: 5
  //   }
  // });
  // console.log("Deleted Successfully", deleteUser);

  // <--------------- Upsert ---------------> //

  const upsertUser = await prisma.user.upsert({
    where: {
      id: 6
    },
    update: {
      name: "Zunaid"
    },
    create: {
      name: "Zunaid",
      email: "zunaid@gmail.com",
    }
  });

  console.log("Upsert....", upsertUser);

}

run();