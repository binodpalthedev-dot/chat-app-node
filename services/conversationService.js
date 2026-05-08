const Conversation = require('../models/Conversation');

exports.findOrCreateConversation = async (user1, user2) => {
  let convo = await Conversation.findOne({
    members: { $all: [user1, user2] }
  });

  if (!convo) {
    convo = await Conversation.create({
      members: [user1, user2].sort()
    });
  }

  return convo;
};